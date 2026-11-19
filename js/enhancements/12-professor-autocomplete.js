/*
 * دليل اقتراح أسماء أعضاء هيئة التدريس
 * المصدر: دليل الطالب 2026-2027، الصفحات 1 و3 و4 و5 و6.
 * أُدرجت وظائف أستاذ/أستاذ مساعد/مدرس/مدرس مساعد؛ استُبعدت صفوف معيد ومعيدة فقط.
 * يعمل محليًا دون اتصال، ولا يغيّر طريقة حفظ النص أو تصدير التصميم.
 */
(function () {
  'use strict';

  var PEOPLE = [
    // قسم المحاسبة — صفحة 1
    { n: 'محمد زيدان إبراهيم زيدان', d: 'المحاسبة' },
    { n: 'محمد علي محمد وهدان', d: 'المحاسبة' },
    { n: 'إبراهيم عبد المجيد علي', d: 'المحاسبة' },
    { n: 'محمد صابر حمودة السيد', d: 'المحاسبة' },
    { n: 'محسن عبيد عبد الغفار يونس', d: 'المحاسبة' },
    { n: 'هناء عبد القادر عبد العزيز الحبشي', d: 'المحاسبة' },
    { n: 'إكرامي جمال السيد زهر', d: 'المحاسبة' },
    { n: 'علاء عاشور عبدالله زلط', d: 'المحاسبة' },
    { n: 'طارق إبراهيم صالح سعادة', d: 'المحاسبة' },
    { n: 'نسرين محمد سعيد المليج', d: 'المحاسبة' },
    { n: 'حاتم عبد الفتاح شراوي', d: 'المحاسبة' },
    { n: 'خالد محمد محمد الجندي', d: 'المحاسبة' },
    { n: 'أسامة عبد المنعم عبد الحميد الخولي', d: 'المحاسبة' },
    { n: 'طارق محمد عمر حشاد', d: 'المحاسبة' },
    { n: 'مروة صابر حمودة السيد', d: 'المحاسبة' },
    { n: 'السيد عيد محمد عيد', d: 'المحاسبة' },
    { n: 'مها محمد ربيع الشافعي', d: 'المحاسبة' },
    { n: 'رفعت محمد النبوي الشربيني', d: 'المحاسبة' },
    { n: 'حسين عبد الله غزال', d: 'المحاسبة' },
    { n: 'أشرف خليفة أحمد خليفة', d: 'المحاسبة' },
    { n: 'محمد عبد المقصود أحمد أبو سليمان', d: 'المحاسبة' },
    { n: 'محمود قطب الرجال محمود مرزوق', d: 'المحاسبة' },
    { n: 'أحمد السيد محمد أبو دنيا', d: 'المحاسبة' },
    { n: 'أحمد عبد الظاهر الوراقي عبد العال', d: 'المحاسبة' },
    { n: 'أحمد نعيم بيومي المشطاوي', d: 'المحاسبة' },
    { n: 'هبة الله جابر فتوح الصواف', d: 'المحاسبة' },
    { n: 'منار سعد محمد حسن', d: 'المحاسبة' },
    { n: 'أحمد جميل محمد صلاح محروس', d: 'المحاسبة' },
    { n: 'محمد فتحي عبد الفتاح عطوط', d: 'المحاسبة' },

    // المدرسون المساعدون بالمحاسبة — صفحة 2؛ لا تشمل صفوف المعيدين أسفل الجدول
    { n: 'شيماء منصور محمود منصور', d: 'المحاسبة' },
    { n: 'أحمد جلال عبد الفتاح الأشقر', d: 'المحاسبة' },
    { n: 'أسماء رفعت عبد المنعم هلال', d: 'المحاسبة' },
    { n: 'سارة أشرف محمود الجمل', d: 'المحاسبة' },
    { n: 'حنان حسني حسن علي البلشي', d: 'المحاسبة' },
    { n: 'محمد صبحي أمين النجار', d: 'المحاسبة' },
    { n: 'مصطفى أحمد موسى محمد', d: 'المحاسبة' },
    { n: 'محمود عوض الله عبد اللطيف هيبة', d: 'المحاسبة' },
    { n: 'سارة إبراهيم عبد الحميد أبو المجد', d: 'المحاسبة' },
    { n: 'آية محمد عبد العزيز المحروق', d: 'المحاسبة' },
    { n: 'آية محمد إبراهيم الوزان', d: 'المحاسبة' },
    { n: 'أحمد ناصر حامد التدميري', d: 'المحاسبة' },
    { n: 'أسماء إسماعيل إبراهيم محمد', d: 'المحاسبة' },
    { n: 'شيماء إبراهيم علي الجندي', d: 'المحاسبة' },
    { n: 'أماني عبد الحكيم فتحي عطا الله', d: 'المحاسبة' },
    { n: 'عروبة ناجي عثمان عاشور', d: 'المحاسبة' },
    { n: 'إيمان عبد الستار عبد المجيد أبو حجر', d: 'المحاسبة' },
    { n: 'محمد بكر محمد شلتوت', d: 'المحاسبة' },
    { n: 'محمد إبراهيم إسماعيل الميهي', d: 'المحاسبة' },
    { n: 'محمد فرج أبو الفتوح فرج', d: 'المحاسبة' },
    { n: 'حنين حمدي محمد عبد الله', d: 'المحاسبة' },
    { n: 'رحاب محمود عبد الحميد الوكيل', d: 'المحاسبة' },
    { n: 'إسراء عاطف عبد الحميد أبو حمدة', d: 'المحاسبة' },
    { n: 'أحمد أشرف عامر البعل', d: 'المحاسبة' },

    // قسم إدارة الأعمال — صفحتا 3 و4 (مدرس فقط من استكمال الصفحة 4)
    { n: 'محمد محمد إبراهيم سيد أحمد', d: 'إدارة الأعمال' },
    { n: 'مصطفى محمود مصطفى أبو بكر', d: 'إدارة الأعمال' },
    { n: 'أحمد أحمد عبد الله اللحلح', d: 'إدارة الأعمال' },
    { n: 'شوقي محمد عبد القوي الصباغ', d: 'إدارة الأعمال' },
    { n: 'حسام الدين محمود أبو العنين', d: 'إدارة الأعمال' },
    { n: 'طارق رشدي عبد الحليم جنة', d: 'إدارة الأعمال' },
    { n: 'محمد حسين كامل عزت البحيري', d: 'إدارة الأعمال' },
    { n: 'أمجد حامد عبد الرازق عمارة', d: 'إدارة الأعمال' },
    { n: 'محمد محمد المتولي الجمال', d: 'إدارة الأعمال' },
    { n: 'أحمد إبراهيم موسى إبراهيم', d: 'إدارة الأعمال' },
    { n: 'يارا محمد محمد عبد الواحد', d: 'إدارة الأعمال' },
    { n: 'أحمد محمود محمد التبيرة', d: 'إدارة الأعمال' },
    { n: 'علاء فرج حسن رضوان', d: 'إدارة الأعمال' },
    { n: 'لمياء عبد الرحيم عبد الكريم سليمان', d: 'إدارة الأعمال' },
    { n: 'دعاء محمد صبري محمد', d: 'إدارة الأعمال' },
    { n: 'أحمد محمد عبد الحي أمين', d: 'إدارة الأعمال' },
    { n: 'دعاء أمين عبد التواب شهيب', d: 'إدارة الأعمال' },
    { n: 'ابتسام أحمد السيد سلام', d: 'إدارة الأعمال' },
    { n: 'علا عبد المنصف أحمد بسيوني', d: 'إدارة الأعمال' },
    { n: 'ياسمين محمد سعيد المليج', d: 'إدارة الأعمال' },
    { n: 'آلاء سعيد السيد حشيش', d: 'إدارة الأعمال' },
    { n: 'سمر محمود شيخ السوق', d: 'إدارة الأعمال' },
    { n: 'إيمان حمدي محمد حبيب', d: 'إدارة الأعمال' },
    { n: 'شيري إبراهيم أمين إبراهيم', d: 'إدارة الأعمال' },
    { n: 'مروة محمد علي السيد يونس', d: 'إدارة الأعمال' },
    { n: 'محمد صلاح الدين عبد الفتاح رزق', d: 'إدارة الأعمال' },
    { n: 'الشيماء محمد هاني فريد', d: 'إدارة الأعمال' },
    { n: 'ياسمين مصطفى موسى مصطفى', d: 'إدارة الأعمال' },
    { n: 'أسماء وهبة ملحي الشيبني', d: 'إدارة الأعمال' },
    { n: 'رانيا محمود كمال الدين يوسف', d: 'إدارة الأعمال' },
    { n: 'رهام جمال الدين محمد', d: 'إدارة الأعمال' },
    { n: 'زينب مجدي محمد الجمل', d: 'إدارة الأعمال' },
    { n: 'آية محمد محمد الشقاوي', d: 'إدارة الأعمال' },

    // المدرسون المساعدون بإدارة الأعمال — صفحة 4؛ صفوف المعيدين مستبعدة
    { n: 'سارة مجدي عبد الغفار سلام', d: 'إدارة الأعمال' },
    { n: 'هند عنتر عبد الحميد الجافي', d: 'إدارة الأعمال' },
    { n: 'هند عادل عبد الحافظ الفقي', d: 'إدارة الأعمال' },
    { n: 'بسمة عكاشة السيد عبد العظيم', d: 'إدارة الأعمال' },
    { n: 'آية عاطف عبد السميع عبد العليم', d: 'إدارة الأعمال' },
    { n: 'هشام محمد عبد المعطي الغنام', d: 'إدارة الأعمال' },
    { n: 'أحمد حسن محمد سليمان', d: 'إدارة الأعمال' },
    { n: 'أميرة محمد إسماعيل عبد الرحيم', d: 'إدارة الأعمال' },
    { n: 'يارا إبراهيم محمد الوراقي', d: 'إدارة الأعمال' },
    { n: 'سلمى علاء علي برار', d: 'إدارة الأعمال' },
    { n: 'سهيلة محمد حافظ موسى', d: 'إدارة الأعمال' },
    { n: 'أسماء أشرف محمد رشاد', d: 'إدارة الأعمال' },
    { n: 'محمود عبد المرضي إبراهيم أبو فرو', d: 'إدارة الأعمال' },
    { n: 'مريم أحمد صلاح الدين أمين', d: 'إدارة الأعمال' },

    // قسم الاقتصاد والمالية العامة — صفحة 5
    { n: 'صقر أحمد صقر علي', d: 'الاقتصاد والمالية العامة' },
    { n: 'سهير محمد السيد حسن', d: 'الاقتصاد والمالية العامة' },
    { n: 'محمد محمد مصطفى البنا', d: 'الاقتصاد والمالية العامة' },
    { n: 'علي شريف عبد الوهاب وردة', d: 'الاقتصاد والمالية العامة' },
    { n: 'عصام أحمد البدري', d: 'الاقتصاد والمالية العامة' },
    { n: 'وفاء بسيوني السيد شحاته', d: 'الاقتصاد والمالية العامة' },
    { n: 'ممدوح عبد المولى عبد السلام', d: 'الاقتصاد والمالية العامة' },
    { n: 'أحلام مرسي السنطاوي', d: 'الاقتصاد والمالية العامة' },
    { n: 'انتصار جابر السيد أحمد', d: 'الاقتصاد والمالية العامة' },
    { n: 'ولاء سعد محمد أحمد', d: 'الاقتصاد والمالية العامة' },
    { n: 'محمد سمير عبدالله زهران', d: 'الاقتصاد والمالية العامة' },
    { n: 'نسرين محمد فهمي الدجوي', d: 'الاقتصاد والمالية العامة' },

    // المدرسون المساعدون بالاقتصاد والمالية العامة — صفحة 5
    { n: 'منى فاروق إبراهيم العراقي', d: 'الاقتصاد والمالية العامة' },
    { n: 'يارا يوسف إبراهيم الخنيزي', d: 'الاقتصاد والمالية العامة' },
    { n: 'أحلام العزب مليجي عبد العال', d: 'الاقتصاد والمالية العامة' },
    { n: 'أحمد عبد الرؤوف حسن أبو العنين', d: 'الاقتصاد والمالية العامة' },
    { n: 'آية أحمد عبد الصمد الفقي', d: 'الاقتصاد والمالية العامة' },
    { n: 'حسناء جمال حسن عبد اللطيف', d: 'الاقتصاد والمالية العامة' },
    { n: 'آلاء إبراهيم عبد الرحيم مبارك', d: 'الاقتصاد والمالية العامة' },
    { n: 'أميرة صفوت إسماعيل عبد الوهاب', d: 'الاقتصاد والمالية العامة' },

    // قسم الرياضة والتأمين والإحصاء — صفحة 6
    { n: 'عبد الحليم عبد الله أحمد القاضي', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'محمود عبد العال محمد مشعال', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'أيمن أحمد أمين عبد اللاه', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'النعماني عبد الحافظ النعماني', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'محمود عبد المغني عبد الله اللحلح', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'هند محمد كامل جبر', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'ولاء عبد الجليل علي إسماعيل', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'أماني عبد الرحمن إبراهيم سوسه', d: 'الرياضة والتأمين والإحصاء' },

    // المدرسون المساعدون بالرياضة والتأمين والإحصاء — صفحة 6
    { n: 'وليد سعيد سليمان فرج الله', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'يارا خالد عبد الرحمن عيسى', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'عصام عبد الله عبد العزيز عبد الرحمن', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'إسلام قطب مصطفى دره', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'إسلام نشأت عبد السميع البنا', d: 'الرياضة والتأمين والإحصاء' },
    { n: 'أسماء أشرف عامر البعل', d: 'الرياضة والتأمين والإحصاء' }
  ];

  // نحافظ على اللقب وعلامات الترقيم كما كتبها المستخدم، ونفصل الاسم فقط.
  var TITLE_RE = /^(\s*(?:(?:[أإآا]\s*\.\s*(?:م\s*\.\s*)?د\s*\.?)|(?:م\s*\.\s*د\s*\.?)|(?:د\s*\.)|(?:[أإآا]\s*\.)|(?:أستاذ(?:ة)?)|(?:دكتور(?:ة)?)|(?:د(?=\s|\/))|(?:[أإآا](?=\s|\/)))(?:\s*\/\s*|\s+)?)(.*)$/u;

  // أسماء الإناث الواردة في دليل الكلية؛ الأسماء غير الموجودة هنا تُعامل كأسماء ذكور.
  var FEMALE_FIRST_NAMES = new Set((
    'هناء مروة مها نسرين هبة منار شيماء أسماء سارة حنان أماني عروبة إيمان حنين رحاب إسراء يارا لمياء دعاء ابتسام علا آلاء سمر شيري زينب آية هند بسمة سلمى سهيلة أميرة منى أحلام انتصار ولاء وفاء حسناء سهير رانيا رهام مريم الشيماء ياسمين'
  ).split(/\s+/).map(normalize));

  function inferGender(name) {
    var first = normalize(name).split(' ')[0] || '';
    return FEMALE_FIRST_NAMES.has(first) ? 'female' : 'male';
  }

  function normalize(value) {
    return String(value || '')
      .normalize('NFKC')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[ؤ]/g, 'و')
      .replace(/[ئ]/g, 'ي')
      .replace(/[\u200e\u200f]/g, '')
      .replace(/[^\u0600-\u06FFa-zA-Z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function splitPrefix(value) {
    var text = String(value || '');
    var match = text.match(TITLE_RE);
    if (match) return { prefix: match[1] || '', query: (match[2] || '').trim() };
    return { prefix: '', query: text.trim() };
  }

  function findMatches(query) {
    var q = normalize(query);
    if (!q) return [];
    var tokens = q.split(' ').filter(Boolean);
    return PEOPLE.map(function (person, index) {
      var name = normalize(person.n);
      var ok = tokens.every(function (token) { return name.indexOf(token) !== -1; });
      return ok ? { person: person, index: index, rank: name.indexOf(q), gender: inferGender(person.n) } : null;
    }).filter(Boolean).sort(function (a, b) {
      var ar = a.rank < 0 ? 9999 : a.rank;
      var br = b.rank < 0 ? 9999 : b.rank;
      return ar - br || a.index - b.index;
    });
  }

  function create(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function attach(input) {
    if (!input || input.dataset.profAutocomplete === '1') return;
    input.dataset.profAutocomplete = '1';

    var host = input.closest('label.field') || input.parentElement;
    if (!host) return;
    host.classList.add('prof-autocomplete-host');

    var menu = create('div', 'prof-suggest');
    menu.hidden = true;
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', 'اقتراحات أسماء أعضاء هيئة التدريس');
    menu.id = 'prof-suggest-' + Math.random().toString(36).slice(2, 9);
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-controls', menu.id);
    input.setAttribute('aria-expanded', 'false');

    // نضع القائمة داخل غلاف مربع الإدخال نفسه حتى تظهر فوق المربع مباشرة.
    var anchor = create('div', 'prof-autocomplete-anchor');
    var inputParent = input.parentNode;
    inputParent.insertBefore(anchor, input);
    anchor.appendChild(input);
    anchor.appendChild(menu);

    var matches = [];
    var activeIndex = -1;
    var hideAfterInput = false;

    function close() {
      menu.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      activeIndex = -1;
    }

    function activate(index) {
      var buttons = menu.querySelectorAll('.prof-suggest-item');
      if (!buttons.length) return;
      activeIndex = Math.max(0, Math.min(index, buttons.length - 1));
      buttons.forEach(function (button, i) {
        button.classList.toggle('is-active', i === activeIndex);
        button.setAttribute('aria-selected', String(i === activeIndex));
      });
      buttons[activeIndex].scrollIntoView(false);
    }

    function applyGender(gender) {
      if (input.matches('[data-field="professor"]')) {
        // أزرار أستاذ/أستاذة الموجودة بالفعل تظل متاحة للتصحيح اليدوي.
        var genderButton = document.querySelector('[data-gender="' + gender + '"]');
        if (genderButton && !genderButton.classList.contains('is-on')) genderButton.click();
        return;
      }
      // حقول الأساتذة الإضافيين تستقبل النوع المقترح من الاسم المختار.
      var genderEvent;
      try {
        genderEvent = new CustomEvent('professor-gender', { detail: gender });
      } catch (error) {
        genderEvent = document.createEvent('CustomEvent');
        genderEvent.initCustomEvent('professor-gender', false, false, gender);
      }
      input.dispatchEvent(genderEvent);
    }

    function choose(item) {
      var parts = splitPrefix(input.value);
      // استبدل جزء الاسم بالاسم الكامل، مع إبقاء اللقب/النقطة/المسافة كما كُتبت.
      input.value = parts.prefix + item.n;
      hideAfterInput = true;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      applyGender(inferGender(item.n));
      close();
      input.focus();
    }

    function render() {
      var parts = splitPrefix(input.value);
      var query = parts.query;
      // ابدأ الاقتراح بعد 6 محارف من الاسم فقط، بعد تجاهل اللقب وعلامات الترقيم.
      var queryLength = Array.from(normalize(query)).length;
      if (queryLength < 6) {
        close();
        return;
      }

      matches = findMatches(query);
      activeIndex = -1;
      while (menu.firstChild) menu.removeChild(menu.firstChild);

      var head = create('div', 'prof-suggest-head');
      head.appendChild(create('span', 'prof-suggest-title', 'اقتراحات من دليل أعضاء هيئة التدريس'));
      head.appendChild(create('span', 'prof-suggest-count', matches.length + ' اسم'));
      menu.appendChild(head);

      if (!matches.length) {
        var empty = create('div', 'prof-suggest-empty');
        empty.appendChild(create('strong', '', 'الاسم غير موجود في الدليل'));
        empty.appendChild(create('span', '', 'كمّل كتابة الاسم بحرية؛ الحقل مش هيغيّر كلامك.'));
        menu.appendChild(empty);
      } else {
        var list = create('div', 'prof-suggest-list');
        matches.forEach(function (entry, index) {
          var button = create('button', 'prof-suggest-item');
          button.type = 'button';
          button.setAttribute('role', 'option');
          button.setAttribute('aria-selected', 'false');
          button.dataset.matchIndex = String(index);
          var copy = create('span', 'prof-suggest-copy');
          copy.appendChild(create('strong', 'prof-suggest-name', entry.person.n));
          copy.appendChild(create('small', 'prof-suggest-dept', entry.person.d));
          button.appendChild(copy);
          button.appendChild(create('span', 'prof-suggest-pick', 'اختيار'));
          list.appendChild(button);
        });
        menu.appendChild(list);
      }

      menu.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }

    input.addEventListener('input', function () {
      if (hideAfterInput) {
        hideAfterInput = false;
        close();
        return;
      }
      render();
    });

    input.addEventListener('focus', function () {
      if (input.value.trim()) render();
    });

    input.addEventListener('keydown', function (event) {
      if (menu.hidden) return;
      if (event.key === 'ArrowDown') {
        if (matches.length) { event.preventDefault(); activate(activeIndex + 1); }
      } else if (event.key === 'ArrowUp') {
        if (matches.length) { event.preventDefault(); activate(activeIndex < 0 ? matches.length - 1 : activeIndex - 1); }
      } else if (event.key === 'Enter' && activeIndex >= 0 && matches[activeIndex]) {
        event.preventDefault();
        choose(matches[activeIndex].person);
      } else if (event.key === 'Escape') {
        close();
      }
    });

    menu.addEventListener('mousedown', function (event) { event.preventDefault(); });
    menu.addEventListener('click', function (event) {
      var button = event.target.closest('.prof-suggest-item');
      if (!button) return;
      var index = Number(button.dataset.matchIndex);
      if (matches[index]) choose(matches[index].person);
    });

    document.addEventListener('pointerdown', function (event) {
      if (!host.contains(event.target)) close();
    });
  }

  function attachAll() {
    var main = document.querySelector('[data-field="professor"]');
    if (main) attach(main);
    document.querySelectorAll('#xpList input').forEach(attach);
  }

  function installExtraProfessorHook() {
    if (typeof window.renderExtraProfs !== 'function' || window.renderExtraProfs.__autocompleteWrapped) return;
    var original = window.renderExtraProfs;
    var wrapped = function () {
      var result = original.apply(this, arguments);
      attachAll();
      return result;
    };
    wrapped.__autocompleteWrapped = true;
    window.renderExtraProfs = wrapped;
  }

  attachAll();
  installExtraProfessorHook();

  // fallback لتغيّر عناصر الإدخال ديناميكيًا دون الاعتماد على توقيت إعادة الرسم
  if (window.MutationObserver) {
    var observer = new MutationObserver(function () { attachAll(); });
    var target = document.getElementById('xpList');
    if (target) observer.observe(target, { childList: true, subtree: true });
  }

  // اسمح لملفات التطوير والفحص بقراءة عدد الأسماء، دون كشف القائمة كواجهة عامة.
  window.__professorAutocompleteCount = PEOPLE.length;
})();
