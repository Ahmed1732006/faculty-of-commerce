/* Designs 22-30 for the exam studio: same nine looks as the announcement studio, built on the exam fields. */
(function () {
  var NAMES = {
    22: ['الذهب الملكي', 'آر ديكو فاخر', 'ذهب على كحلي، لوحة عنوان سداسية وزوايا مروحية.'],
    23: ['النيون', 'ليل متوهج', 'إطار نيون متوهج وأرضية شبكية بمنظور على خلفية ليلية.'],
    24: ['قصاصات الورق', 'طبقات مقصوصة', 'طبقات ورق مقصوصة بالأخضر المائي والكهرماني وظلال ثقيلة.'],
    25: ['المخطط الهندسي', 'بلوبرنت', 'شبكة مخطط هندسي أزرق بخطوط بيضاء وعلامات قياس.'],
    26: ['الزخرفة الإسلامية', 'زخرفة وقوس', 'زمرد وذهب بنقش نجمي وقوس للعنوان.'],
    27: ['زجاج الغروب', 'زجاج شفاف', 'بطاقات زجاجية فوق خلفية غروب متدرجة.'],
    28: ['عاجل', 'نشرة إخبارية', 'نشرة تلفزيونية: شريط أحمر ولوحة عنوان بيضاء وشريط سفلي.'],
    29: ['لوحة الفلين', 'ورق مثبّت', 'لوحة فلين بورق مثبّت بدبابيس وملاحظة صفراء مائلة.'],
    30: ['التحرير السويسري', 'تايبوجرافي جريء', 'ملصق طباعي جريء بالأسود والأحمر وكتل حادة.']
  };
  var ISSUE = { 22: 'إعلان رسمي', 23: 'NEW DROP', 24: 'إعلان الامتحان', 25: 'A-01', 26: 'إعلان الكلية', 27: 'إعلان الكلية', 28: 'إعلان هام', 29: 'مهم', 30: 'إعلان' };
  Object.keys(NAMES).forEach(function (n) {
    DESIGN_INFO[n] = { name: NAMES[n][0], tag: NAMES[n][1], hint: NAMES[n][2] };
    window['nx' + n] = function () { return nxBuild(Number(n)); };
  });
  window.nxBuild = function (n) {
    var deco = window.NEW_DESIGN_DECO ? window.NEW_DESIGN_DECO(n) : '';
    return '<div class="design-root nx d' + n + '">' + deco +
      '<header class="nx-head">' + brandLine('nx-brand') + '<span class="nx-issue">' + ISSUE[n] + '</span></header>' +
      '<div class="nx-main">' + headlineSevenExtra('nx-title') + cleanSubject('nx-subject', 76) + '</div>' +
      '<div class="nx-bottom">' + cleanMetaSevenExtra('nx-meta') + cleanScheduleSevenExtra('nx-sched') + cleanProfessorSevenExtra('nx-prof') + '</div></div>';
  };
  var src = String(renderInto);
  if (src.indexOf('22:nx22') < 0) {
    var patched = src.replace('21:design21}', '21:design21,22:nx22,23:nx23,24:nx24,25:nx25,26:nx26,27:nx27,28:nx28,29:nx29,30:nx30}');
    window.renderInto = (0, eval)('(' + patched + ')');
  }
  // cards: new group at the top of the picker
  var groups = document.querySelector('.design-groups');
  if (groups && !document.querySelector('[data-design="22"]')) {
    var order = [22, 23, 24, 25, 26, 27, 28, 29, 30];
    var sec = document.createElement('section');
    sec.className = 'design-group design-group-featured';
    sec.setAttribute('role', 'group');
    sec.innerHTML = '<header class="design-group-head"><div class="design-group-heading"><span class="design-group-kicker"><i>✦</i> جديد</span><h3>تسعة تصميمات جديدة</h3><p>نفس تصميمات استوديو الإعلانات، مضبوطة على بيانات الامتحان.</p></div><span class="design-group-count">09</span></header><div class="designs">' +
      order.map(function (n) { return '<button class="design-card" data-design="' + n + '" type="button" role="radio" aria-checked="false"><span class="mini mini-' + n + '"><i></i><i></i><i></i></span><strong>' + NAMES[n][0] + '</strong><span>' + NAMES[n][1] + '</span></button>'; }).join('') + '</div>';
    groups.insertBefore(sec, groups.firstChild);
    sec.querySelectorAll('[data-design]').forEach(function (b) { b.addEventListener('click', function () { update({ design: Number(b.dataset.design) }); }); });
  }
})();
