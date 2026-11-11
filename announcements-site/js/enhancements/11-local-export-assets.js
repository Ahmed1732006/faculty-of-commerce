/* Local-file-safe export resources. The large data manifest is loaded only when the user exports. */
(function () {
  'use strict';
  var loading = null;
  function ensureLocalExportAssets() {
    if (window.__STUDIO_LOCAL_EXPORT_ASSETS__) return Promise.resolve(true);
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var script = document.createElement('script');
      script.src = new URL('../js/export-assets/local-export-assets.js', document.baseURI).href;
      script.async = true;
      script.onload = function () {
        if (window.__STUDIO_LOCAL_EXPORT_ASSETS__) resolve(true);
        else reject(new Error('export-assets-manifest-empty'));
      };
      script.onerror = function () { reject(new Error('export-assets-manifest-load-failed')); };
      document.head.appendChild(script);
    });
    return loading;
  }
  function localExportFetch(url) {
    var map = window.__STUDIO_LOCAL_EXPORT_ASSETS__;
    if (!map || !url) return null;
    var path = String(url).split('#')[0].split('?')[0];
    try { path = decodeURIComponent(new URL(path, document.baseURI).pathname); } catch (e) {}
    var filename = path.slice(path.lastIndexOf('/') + 1);
    return map[filename] || null;
  }
  window.__ensureLocalExportAssets = ensureLocalExportAssets;
  window.__localExportAssetFetch = localExportFetch;
  window.__localExportFontCss = function () { return window.__STUDIO_LOCAL_EXPORT_FONT_CSS__ || ''; };
})();
