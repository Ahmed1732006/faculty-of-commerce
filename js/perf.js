/* وضع الأداء: يعطّل فقط الخلفيات المتحركة الكبيرة (عبر perf.css). لا نفعّل class=lite عشان أنيميشن الأزرار والتمييز يفضل شغال. */
(function(){document.documentElement.classList.add('fast');window.__lite=true})();
