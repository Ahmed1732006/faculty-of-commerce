/* Minimal store-only ZIP writer shared by both sites. window.__makeZip([{name, blob}]) -> Promise<Blob> */
(function(){
  function u16(value) { const a = new Uint8Array(2); new DataView(a.buffer).setUint16(0, value, true); return a; }
  function u32(value) { const a = new Uint8Array(4); new DataView(a.buffer).setUint32(0, value >>> 0, true); return a; }
  const crcTable = (() => {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; table[n] = c >>> 0; }
    return table;
  })();
  function crc32(bytes) { let crc = 0xffffffff; for (let i = 0; i < bytes.length; i++) crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8); return (crc ^ 0xffffffff) >>> 0; }

  function writeZipFields(view, fields) {
    let offset = 0;
    fields.forEach(([value, bytes]) => {
      if (bytes === 2) view.setUint16(offset, value, true);
      else view.setUint32(offset, value >>> 0, true);
      offset += bytes;
    });
  }

  async function makeZip(entries) {
    // Build ZIP records with typed-array writes; spreading image bytes into an
    // array literal can exceed JavaScript's argument limit for large PNGs.
    if (entries.length > 65535) throw new Error('Too many files for a standard ZIP archive.');
    const localParts = [], centralParts = [];
    let offset = 0;
    const now = new Date();
    const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | (Math.floor(now.getSeconds() / 2) & 31);
    const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);
    for (const entry of entries) {
      const name = new TextEncoder().encode(entry.name);
      const data = new Uint8Array(await entry.blob.arrayBuffer());
      if (name.length > 65535 || data.length > 0xffffffff || offset > 0xffffffff) throw new Error('A file is too large for a standard ZIP archive.');
      const crc = crc32(data);
      const local = new Uint8Array(30 + name.length + data.length);
      const localView = new DataView(local.buffer);
      writeZipFields(localView, [
        [0x04034b50,4],[20,2],[0x0800,2],[0,2],[dosTime,2],[dosDate,2],
        [crc,4],[data.length,4],[data.length,4],[name.length,2],[0,2]
      ]);
      local.set(name, 30);
      local.set(data, 30 + name.length);
      localParts.push(local);

      const central = new Uint8Array(46 + name.length);
      const centralView = new DataView(central.buffer);
      writeZipFields(centralView, [
        [0x02014b50,4],[20,2],[20,2],[0x0800,2],[0,2],[dosTime,2],[dosDate,2],
        [crc,4],[data.length,4],[data.length,4],[name.length,2],[0,2],[0,2],
        [0,2],[0,2],[0,4],[offset,4]
      ]);
      central.set(name, 46);
      centralParts.push(central);
      offset += local.length;
    }
    const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
    if (offset + centralSize > 0xffffffff) throw new Error('The ZIP archive is too large for the standard ZIP format.');
    const end = new Uint8Array(22);
    writeZipFields(new DataView(end.buffer), [
      [0x06054b50,4],[0,2],[0,2],[entries.length,2],[entries.length,2],
      [centralSize,4],[offset,4],[0,2]
    ]);
    return new Blob([...localParts, ...centralParts, end], { type: 'application/zip' });
  }

  window.__makeZip = makeZip;
})();
