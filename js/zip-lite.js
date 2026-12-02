/* Store-only ZIP writer shared by both sites. window.__makeZip([{name, blob}]) -> Promise<Blob>.
   Memory-light: each image is read in 1 MB slices only to compute its CRC, and the original Blob is
   placed in the archive as-is (no byte copies), so 40+ full-size PNGs do not exhaust phone memory. */
(function(){
  const crcTable = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; table[n] = c >>> 0; }
    return table;
  })();
  function crcUpdate(crc, bytes) { for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8); return crc; }
  async function crcOfBlob(blob) {
    let crc = 0xffffffff; const STEP = 1048576;
    for (let pos = 0; pos < blob.size; pos += STEP) {
      crc = crcUpdate(crc, new Uint8Array(await blob.slice(pos, Math.min(blob.size, pos + STEP)).arrayBuffer()));
      if ((pos / STEP) % 4 === 3) await new Promise(r => setTimeout(r, 0));
    }
    return (crc ^ 0xffffffff) >>> 0;
  }
  function put(view, fields) {
    let offset = 0;
    fields.forEach(([value, bytes]) => { if (bytes === 2) view.setUint16(offset, value, true); else view.setUint32(offset, value >>> 0, true); offset += bytes; });
  }
  async function makeZip(entries, onProgress) {
    if (entries.length > 65535) throw new Error('Too many files for a standard ZIP archive.');
    const parts = [], central = [];
    let offset = 0;
    const now = new Date();
    const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | (Math.floor(now.getSeconds() / 2) & 31);
    const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);
    let i = 0;
    for (const entry of entries) {
      const name = new TextEncoder().encode(entry.name);
      const size = entry.blob.size;
      if (name.length > 65535 || size > 0xffffffff || offset > 0xffffffff) throw new Error('A file is too large for a standard ZIP archive.');
      const crc = await crcOfBlob(entry.blob);
      const head = new Uint8Array(30 + name.length);
      put(new DataView(head.buffer), [[0x04034b50,4],[20,2],[0x0800,2],[0,2],[dosTime,2],[dosDate,2],[crc,4],[size,4],[size,4],[name.length,2],[0,2]]);
      head.set(name, 30);
      parts.push(head, entry.blob);
      const c = new Uint8Array(46 + name.length);
      put(new DataView(c.buffer), [[0x02014b50,4],[20,2],[20,2],[0x0800,2],[0,2],[dosTime,2],[dosDate,2],[crc,4],[size,4],[size,4],[name.length,2],[0,2],[0,2],[0,2],[0,2],[0,4],[offset,4]]);
      c.set(name, 46);
      central.push(c);
      offset += head.length + size;
      i++; if (onProgress) onProgress(i, entries.length);
    }
    const centralSize = central.reduce((s, p) => s + p.length, 0);
    if (offset + centralSize > 0xffffffff) throw new Error('The ZIP archive is too large for the standard ZIP format.');
    const end = new Uint8Array(22);
    put(new DataView(end.buffer), [[0x06054b50,4],[0,2],[0,2],[entries.length,2],[entries.length,2],[centralSize,4],[offset,4],[0,2]]);
    return new Blob([...parts, ...central, end], { type: 'application/zip' });
  }
  window.__makeZip = makeZip;
})();
