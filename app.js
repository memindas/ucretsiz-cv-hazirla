'use strict';

/* ==========================================================================
   Ücretsiz CV Hazırla — tamamen tarayıcıda çalışır, hiçbir veri sunucuya gitmez.
   ========================================================================== */

const STORAGE_KEY = 'ucretsizCV_data';
const THEME_KEY = 'ucretsizCV_theme';

// "accent": şablonun kendi vurgu rengi; kullanıcı renk seçerse o geçerli olur.
// "note": seçilen şablonun altında görünen kullanım önerisi.
const THEMES = {
  'theme-modern': { accent: '#2563eb', note: 'İki sütunlu, dengeli görünüm. Çoğu başvuruya uygun.' },
  'theme-classic': { accent: '#222222', note: 'Tek sütun. İnternetten başvururken en güvenli seçim; işe alım yazılımları (ATS) en rahat bunu okur.' },
  'theme-minimal': { accent: '#555555', note: 'İki sütunlu, sade görünüm. Kısa CV\'lere uygun; başvuru formuna yükleyecekseniz Klasik daha güvenli.' },
  'theme-creative': { accent: '#e11d48', note: 'Koyu kenar çubuklu. Tasarım işlerine uygun; başvuru formuna yükleyecekseniz Klasik daha güvenli.' },
  'theme-academic': { accent: '#000000', note: 'Tek sütun, tarihler solda. Akademik başvurulara uygun.' }
};
const DEFAULT_THEME = 'theme-modern';
const SIZES = { small: 0.92, normal: 1, large: 1.08 };

// "label": editörde görünen ad, "title": CV'de seçilen CV diline göre basılan başlık.
const SECTIONS = {
  summary: { label: 'Profil Özeti', title: { tr: 'Profil', en: 'Summary' } },
  experience: { label: 'İş Deneyimi', title: { tr: 'İş Deneyimi', en: 'Work Experience' } },
  education: { label: 'Eğitim', title: { tr: 'Eğitim', en: 'Education' } },
  projects: { label: 'Projeler', title: { tr: 'Projeler', en: 'Projects' } },
  certificates: { label: 'Sertifikalar', title: { tr: 'Sertifikalar', en: 'Certifications' } },
  skills: { label: 'Yetenekler', title: { tr: 'Yetenekler', en: 'Skills' } },
  languages: { label: 'Yabancı Diller', title: { tr: 'Yabancı Diller', en: 'Languages' } },
  references: { label: 'Referanslar', title: { tr: 'Referanslar', en: 'References' } }
};
const MAIN_KEYS = ['summary', 'experience', 'education', 'projects', 'certificates'];
const SIDE_KEYS = ['skills', 'languages', 'references'];

const PERSONAL_FIELDS = ['name', 'surname', 'title', 'email', 'phone', 'location', 'linkedin', 'website', 'summary'];

// Tekrarlanan kayıtların (deneyim, eğitim...) form alanları tek yerden tanımlanır.
const LISTS = {
  experience: {
    noun: 'Deneyim',
    fields: [
      { key: 'role', label: 'Pozisyon', placeholder: 'Örn: Satış Danışmanı' },
      { key: 'company', label: 'Şirket' },
      { key: 'date', label: 'Tarih', placeholder: '2020 - Devam' },
      { key: 'desc', label: 'Açıklama', multiline: true, hint: 'Madde yapmak için satırın başına - koyun.' }
    ]
  },
  education: {
    noun: 'Eğitim',
    fields: [
      { key: 'degree', label: 'Bölüm / Derece', placeholder: 'Örn: İşletme (Lisans)' },
      { key: 'school', label: 'Okul' },
      { key: 'date', label: 'Tarih', placeholder: '2016 - 2020' }
    ]
  },
  projects: {
    noun: 'Proje',
    fields: [
      { key: 'name', label: 'Proje Adı' },
      { key: 'link', label: 'Bağlantı', placeholder: 'github.com/kullanici/proje' },
      { key: 'date', label: 'Tarih', placeholder: '2023' },
      { key: 'desc', label: 'Açıklama', multiline: true, hint: 'Madde yapmak için satırın başına - koyun.' }
    ]
  },
  certificates: {
    noun: 'Sertifika',
    fields: [
      { key: 'name', label: 'Sertifika Adı' },
      { key: 'issuer', label: 'Veren Kurum' },
      { key: 'date', label: 'Tarih', placeholder: '2023' }
    ]
  },
  references: {
    noun: 'Referans',
    fields: [
      { key: 'name', label: 'Ad Soyad' },
      { key: 'role', label: 'Unvan / Şirket' },
      { key: 'contact', label: 'İletişim', placeholder: 'E-posta veya telefon' }
    ]
  },
  customSections: {
    noun: 'Özel Bölüm',
    fields: [
      { key: 'title', label: 'Başlık', placeholder: 'Örn: Yayınlar' },
      { key: 'column', label: 'Sütun', options: [['main', 'Ana sütun'], ['side', 'Yan sütun']] },
      { key: 'content', label: 'İçerik (her satıra bir madde)', multiline: true }
    ]
  }
};

// CV tamamen boşken önizlemede soluk gösterilir; asla yazdırılmaz.
const PLACEHOLDER_DATA = {
  tr: {
    personal: {
      name: 'Ad', surname: 'Soyad', title: 'Ünvan', email: 'E-posta', phone: 'Telefon', location: 'Şehir', linkedin: 'LinkedIn',
      summary: 'Kariyer özetiniz burada görünecek.'
    },
    experience: [{ role: 'Pozisyon', company: 'Şirket', date: 'Tarih', desc: 'Görev ve başarılarınız.' }],
    education: [{ degree: 'Bölüm', school: 'Okul', date: 'Tarih' }],
    skills: 'Yetenek 1\nYetenek 2\nYetenek 3',
    languages: 'Dil (Seviye)'
  },
  en: {
    lang: 'en',
    personal: {
      name: 'Ad', surname: 'Soyad', title: 'Job Title', email: 'Email', phone: 'Phone', location: 'City', linkedin: 'LinkedIn',
      summary: 'Your career summary will appear here.'
    },
    experience: [{ role: 'Position', company: 'Company', date: 'Date', desc: 'Your responsibilities and achievements.' }],
    education: [{ degree: 'Degree', school: 'School', date: 'Date' }],
    skills: 'Skill 1\nSkill 2\nSkill 3',
    languages: 'Language (Level)'
  }
};

/* --- Yardımcılar --------------------------------------------------------- */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

const toText = (value) => (typeof value === 'string' || typeof value === 'number' ? String(value) : '');
const toLines = (value) => toText(value).split('\n').map((line) => line.trim()).filter(Boolean);
const newCustomId = () => `custom-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// Düz metni paragraflara, "-" veya "•" ile başlayan satırları madde listesine çevirir.
function richText(value) {
  let html = '';
  let bullets = [];
  const flush = () => {
    if (bullets.length) html += `<ul class="cv-bullets">${bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`;
    bullets = [];
  };
  toLines(value).forEach((line) => {
    const bullet = line.match(/^[-•*]\s+(.+)$/);
    if (bullet) {
      bullets.push(escapeHtml(bullet[1]));
    } else {
      flush();
      html += `<p>${escapeHtml(line)}</p>`;
    }
  });
  flush();
  return html;
}

// Yalnızca http(s) adreslerini bağlantıya çevirir; "javascript:" gibi şemalar düz metin kalır.
function webHref(value) {
  const text = toText(value).trim();
  if (/^https?:\/\/\S+$/i.test(text)) return text;
  if (/^[\p{L}\d-]+(\.[\p{L}\d-]+)+(:\d+)?([/?#]\S*)?$/u.test(text)) return `https://${text}`;
  return '';
}
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(toText(value).trim());
const isPhone = (value) => /^\+?[\d\s().-]{7,20}$/.test(toText(value).trim());

function linked(value, href) {
  return href ? `<a href="${escapeHtml(href)}">${escapeHtml(value)}</a>` : escapeHtml(value);
}

// Kapalı bir <details> içindeki alan odak alamaz; önce bölümü açar.
function focusField(field) {
  field.closest('details').open = true;
  field.focus();
}

/* --- Veri modeli --------------------------------------------------------- */

function emptyData() {
  return {
    personal: { name: '', surname: '', title: '', email: '', phone: '', location: '', linkedin: '', website: '', summary: '', photo: '', accent: '' },
    experience: [],
    education: [],
    skills: '',
    languages: '',
    projects: [],
    certificates: [],
    references: [],
    customSections: [],
    layout: { mainOrder: [...MAIN_KEYS], sideOrder: [...SIDE_KEYS], hidden: {} },
    size: 'normal',
    lang: 'tr'
  };
}

// Eski localStorage kayıtlarını ve içe aktarılan yedekleri güvenli, eksiksiz bir modele çevirir.
// Yedek dosyası dışarıdan gelebildiği için hiçbir alan doğrulanmadan HTML'e girmemelidir.
function migrate(raw) {
  const data = emptyData();
  if (!raw || typeof raw !== 'object') return data;

  const personal = raw.personal && typeof raw.personal === 'object' ? raw.personal : {};
  PERSONAL_FIELDS.forEach((key) => { data.personal[key] = toText(personal[key]); });
  if (/^data:image\/(png|jpe?g|webp|gif);base64,[a-z\d+/=]+$/i.test(toText(personal.photo))) data.personal.photo = personal.photo;
  // '#3b82f6' eski sürümün herkese yazdığı varsayılandı; bilinçli bir seçim sayılmaz.
  if (/^#[\da-f]{6}$/i.test(toText(personal.accent)) && personal.accent !== '#3b82f6') data.personal.accent = personal.accent;

  Object.entries(LISTS).forEach(([type, { fields }]) => {
    if (!Array.isArray(raw[type])) return;
    data[type] = raw[type].filter((item) => item && typeof item === 'object').map((item) => {
      const clean = {};
      fields.forEach(({ key }) => { clean[key] = toText(item[key]); });
      if (type === 'customSections') {
        clean.id = /^custom-[\w-]+$/.test(toText(item.id)) ? item.id : newCustomId();
        clean.column = item.column === 'side' ? 'side' : 'main';
      }
      return clean;
    });
  });
  data.skills = toText(raw.skills);
  data.languages = toText(raw.languages);
  if (Object.hasOwn(SIZES, toText(raw.size))) data.size = raw.size;
  if (raw.lang === 'en') data.lang = 'en';

  const layout = raw.layout && typeof raw.layout === 'object' ? raw.layout : {};
  if (Array.isArray(layout.mainOrder)) data.layout.mainOrder = layout.mainOrder.map(toText);
  if (Array.isArray(layout.sideOrder)) data.layout.sideOrder = layout.sideOrder.map(toText);
  const hidden = layout.hidden && typeof layout.hidden === 'object' ? layout.hidden : {};
  normalizeLayout(data);
  [...data.layout.mainOrder, ...data.layout.sideOrder].forEach((key) => { if (hidden[key] === true) data.layout.hidden[key] = true; });
  return data;
}

// Sıralama dizilerini var olan bölümlerle eşitler: bilinmeyenleri atar, eksikleri sona ekler.
function normalizeLayout(data) {
  const customIds = (column) => data.customSections.filter((s) => s.column === column).map((s) => s.id);
  const sync = (order, allowed) => [...new Set([...order.filter((key) => allowed.includes(key)), ...allowed])];
  data.layout.mainOrder = sync(data.layout.mainOrder, [...MAIN_KEYS, ...customIds('main')]);
  data.layout.sideOrder = sync(data.layout.sideOrder, [...SIDE_KEYS, ...customIds('side')]);
}

const isBlankItem = (type, item) => LISTS[type].fields.every(({ key, options }) => options || !toText(item[key]).trim());

function hasContent(data) {
  return Boolean(data.personal.photo)
    || PERSONAL_FIELDS.some((key) => toText(data.personal[key]).trim())
    || Object.keys(LISTS).some((type) => data[type].some((item) => !isBlankItem(type, item)))
    || Boolean(data.skills.trim() || data.languages.trim());
}

// examples.js içindeki bir örneği seçilen dilde tam veri modeline çevirir.
function exampleData(example, lang) {
  const { title, location, summary, ...lists } = example[lang];
  return migrate({ ...lists, personal: { ...example.person, title, location, summary }, layout: example.layout, lang });
}

// Görünüm ayarları dışında kalan, kullanıcının yazdığı içerik.
const contentOf = ({ personal, lang, size, layout, ...lists }) => JSON.stringify([{ ...personal, photo: '', accent: '' }, lists]);

/* --- CV çıktısı ---------------------------------------------------------- */

function itemHtml({ title, date, subtitle, desc }) {
  return `
    <article class="cv-item${date ? '' : ' cv-item-undated'}">
      ${title || date ? `<div class="cv-item-head">
        ${title ? `<h4 class="cv-item-title">${title}</h4>` : ''}
        ${date ? `<span class="cv-item-date">${date}</span>` : ''}
      </div>` : ''}
      ${subtitle ? `<p class="cv-item-subtitle">${subtitle}</p>` : ''}
      ${desc ? `<div class="cv-item-desc">${desc}</div>` : ''}
    </article>`;
}

const listHtml = (value) => {
  const lines = toLines(value);
  return lines.length ? `<ul class="cv-list">${lines.map((line) => `<li>${escapeHtml(line)}</li>`).join('')}</ul>` : '';
};

const ITEM_RENDERERS = {
  experience: (e) => ({ title: escapeHtml(e.role), date: escapeHtml(e.date), subtitle: escapeHtml(e.company), desc: richText(e.desc) }),
  education: (e) => ({ title: escapeHtml(e.degree), date: escapeHtml(e.date), subtitle: escapeHtml(e.school) }),
  projects: (p) => ({ title: escapeHtml(p.name), date: escapeHtml(p.date), subtitle: linked(p.link, webHref(p.link)), desc: richText(p.desc) }),
  certificates: (c) => ({ title: escapeHtml(c.name), date: escapeHtml(c.date), subtitle: escapeHtml(c.issuer) }),
  references: (r) => ({ title: escapeHtml(r.name), subtitle: escapeHtml(r.role), desc: linked(r.contact, isEmail(r.contact) ? `mailto:${r.contact.trim()}` : '') })
};

function sectionHtml(data, key) {
  if (data.layout.hidden[key]) return '';
  const custom = data.customSections.find((s) => s.id === key);
  let title = SECTIONS[key]?.title[data.lang];
  let body = '';
  if (custom) {
    title = custom.title.trim();
    body = listHtml(custom.content);
  } else if (key === 'summary') {
    body = richText(data.personal.summary);
  } else if (key === 'skills' || key === 'languages') {
    body = listHtml(data[key]);
  } else {
    body = data[key].filter((item) => !isBlankItem(key, item)).map((item) => itemHtml(ITEM_RENDERERS[key](item))).join('');
  }
  if (!body) return '';
  return `<section class="cv-section cv-section-${custom ? 'custom' : key}">
    ${title ? `<h3 class="cv-section-title">${escapeHtml(title)}</h3>` : ''}
    <div class="cv-section-content">${body}</div>
  </section>`;
}

function headerHtml(p) {
  const contacts = [
    linked(p.email, isEmail(p.email) ? `mailto:${p.email.trim()}` : ''),
    linked(p.phone, isPhone(p.phone) ? `tel:${p.phone.replace(/[^\d+]/g, '')}` : ''),
    escapeHtml(p.location),
    linked(p.linkedin, webHref(p.linkedin)),
    linked(p.website, webHref(p.website))
  ].filter((item) => item.trim());
  const fullName = `${p.name} ${p.surname}`.trim();
  // İsim İngilizce CV'de de Türkçe kurala göre büyütülür (Elif → ELİF); bu yüzden lang="tr" taşır.
  // Uzun ad/soyadlar kelime ortasından bölünmesin diye daha küçük yazılır.
  const longName = fullName.length > 24 || fullName.split(/\s+/).some((word) => word.length > 10);
  return `<header class="cv-header">
    ${p.photo ? `<img class="cv-photo" src="${escapeHtml(p.photo)}" alt="${escapeHtml(fullName)}" decoding="sync">` : ''}
    <div class="cv-name-box">
      ${fullName ? `<h2 class="cv-full-name${longName ? ' cv-name-long' : ''}" lang="tr">${escapeHtml(fullName)}</h2>` : ''}
      ${p.title.trim() ? `<p class="cv-job-title">${escapeHtml(p.title)}</p>` : ''}
    </div>
    ${contacts.length ? `<ul class="cv-contact">${contacts.map((c) => `<li>${c}</li>`).join('')}</ul>` : ''}
  </header>`;
}

function documentHtml(data, theme) {
  const header = headerHtml(data.personal);
  const main = data.layout.mainOrder.map((key) => sectionHtml(data, key)).join('');
  const side = data.layout.sideOrder.map((key) => sectionHtml(data, key)).join('');
  // Metin PDF'e bu sırayla yazılır. İşe alım yazılımları deneyimi yeteneklerden önce okusun diye
  // ana sütun, solda görünse bile yan sütundan önce gelir; yerleşimi CSS ızgarası belirler.
  if (theme === 'theme-creative') {
    return `<div class="cv-body">${header}<div class="cv-main-col">${main}</div><div class="cv-side-col">${side}</div></div>`;
  }
  const single = main && side ? '' : ' cv-body-single';
  return `${header}<div class="cv-body${single}">${main ? `<div class="cv-main-col">${main}</div>` : ''}${side ? `<div class="cv-side-col">${side}</div>` : ''}</div>`;
}

/* --- Uygulama ------------------------------------------------------------ */

const app = {
  data: emptyData(),
  theme: DEFAULT_THEME,
  undoState: null,
  toastTimer: 0,

  init() {
    try {
      this.data = migrate(JSON.parse(localStorage.getItem(STORAGE_KEY)));
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (Object.hasOwn(THEMES, savedTheme ?? '')) this.theme = savedTheme;
    } catch (error) {
      console.error('Kayıtlı CV okunamadı', error);
    }
    this.bindEvents();
    this.renderExamples();
    this.refreshEditor();
    this.render();
    new ResizeObserver(() => this.fitPreview()).observe($('#preview-stage'));
    document.fonts?.ready.then(() => this.updatePageCount());
  },

  bindEvents() {
    document.addEventListener('input', (event) => this.onInput(event.target));
    document.addEventListener('change', (event) => this.onChange(event.target));
    document.addEventListener('focusout', (event) => this.validateField(event.target));
    document.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-action]');
      if (button) this.onAction(button.dataset.action, button);
      else if (event.target.id === 'examples-dialog') event.target.close(); // pencerenin dışına tıklama
    });
    // Dosya adı ve PDF dili sayfadan alınır; Ctrl+P ile yazdırıldığında da doğru olmalı.
    const pageTitle = document.title;
    window.addEventListener('beforeprint', () => {
      document.title = this.fileTitle();
      document.documentElement.lang = this.data.lang;
    });
    window.addEventListener('afterprint', () => {
      document.title = pageTitle;
      document.documentElement.lang = 'tr';
    });
  },

  onInput(el) {
    const { personal, text, type, index, field } = el.dataset;
    if (personal) this.data.personal[personal] = el.value;
    else if (text) this.data[text] = el.value;
    else if (type) {
      this.data[type][index][field] = el.value;
      this.updateItemHeading(el, type, index);
      if (type === 'customSections') {
        normalizeLayout(this.data);
        this.renderLayoutPanel();
      }
    } else if (el.id === 'cv-accent') {
      this.setAccent(el.value);
      return;
    } else return;

    if (el.getAttribute('aria-invalid') === 'true') this.validateField(el);
    this.updateSummaryCount();
    this.updateBadges();
    this.commit();
  },

  onChange(el) {
    if (el.id === 'photo-file') this.handlePhoto(el);
    else if (el.id === 'import-file') this.importJSON(el);
    else if (el.dataset.section) {
      if (el.checked) delete this.data.layout.hidden[el.dataset.section];
      else this.data.layout.hidden[el.dataset.section] = true;
      this.commit();
    }
  },

  onAction(action, button) {
    const { type, value } = button.dataset;
    const index = Number(button.dataset.index);
    const direction = Number(button.dataset.direction);
    switch (action) {
      case 'theme': this.setTheme(value); break;
      case 'accent': this.setAccent(value); break;
      case 'size': this.data.size = value; this.updateStyleControls(); this.commit(); break;
      case 'lang': this.setLang(value); break;
      case 'view': this.setView(value); break;
      case 'print': this.print(); break;
      case 'open-examples': this.openExamples(); break;
      case 'close-examples': $('#examples-dialog').close(); break;
      case 'example': this.loadExample(value); break;
      case 'clear': this.replaceData({ ...emptyData(), lang: this.data.lang }, 'Tüm bilgiler temizlendi.'); break;
      case 'export': this.exportJSON(); break;
      case 'remove-photo': this.data.personal.photo = ''; this.updatePhotoPreview(); this.commit(); break;
      case 'add-item': this.addItem(type); break;
      case 'remove-item': this.removeItem(type, index); break;
      case 'move-item': this.moveItem(type, index, direction); break;
      case 'move-section': this.moveSection(value, direction); break;
      case 'undo': this.undo(); break;
    }
  },

  /* Kaydet + önizlemeyi yenile */
  commit() {
    this.save();
    this.render();
  },

  save() {
    const status = $('#save-status');
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      localStorage.setItem(THEME_KEY, this.theme);
      status.textContent = 'Bu tarayıcıya kaydedildi';
      status.classList.remove('is-error');
    } catch (error) {
      console.error('Kaydetme hatası (depolama dolu veya kapalı olabilir)', error);
      status.textContent = 'Kaydedilemedi, yedeğinizi indirin';
      status.classList.add('is-error');
    }
  },

  render() {
    const doc = $('#cv-preview');
    const empty = !hasContent(this.data);
    doc.className = `cv-document ${this.theme}${empty ? ' is-placeholder' : ''}`;
    doc.lang = this.data.lang; // büyük harfe çevirmede i/İ ayrımını da belirler
    doc.style.setProperty('--cv-accent', this.data.personal.accent || THEMES[this.theme].accent);
    doc.style.setProperty('--cv-scale', SIZES[this.data.size]);
    doc.innerHTML = documentHtml(empty ? migrate(PLACEHOLDER_DATA[this.data.lang]) : this.data, this.theme);
    // Yazdırırken sayfa zemini (Kreatif kenar çubuğu) kök öğeden boyanır.
    document.documentElement.dataset.cvTheme = empty ? '' : this.theme;
    this.updatePageCount();
  },

  /* --- Önizleme --- */
  fitPreview() {
    const stage = $('#preview-stage');
    if (!stage.clientWidth) return;
    const a4Width = 210 / 25.4 * 96;
    $('#cv-preview').style.zoom = Math.min(1, stage.clientWidth / a4Width);
    this.updatePageCount();
  },

  updatePageCount() {
    const doc = $('#cv-preview');
    const box = doc.getBoundingClientRect();
    const label = $('#page-count');
    if (!box.width || doc.classList.contains('is-placeholder')) {
      label.textContent = '';
      return;
    }
    const heightMm = box.height / box.width * 210;
    const marginMm = 15;
    const pages = heightMm <= 297.5 ? 1 : Math.ceil((heightMm - 2 * marginMm) / (297 - 2 * marginMm));
    label.textContent = pages === 1 ? '1 sayfa' : `Yaklaşık ${pages} sayfa`;
  },

  setView(view) {
    document.body.dataset.view = view;
    $$('[data-action="view"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === view)));
    window.scrollTo(0, 0);
    this.fitPreview();
  },

  /* --- Görünüm ayarları --- */
  setTheme(theme) {
    this.theme = theme;
    this.updateStyleControls();
    this.commit();
  },

  setAccent(value) {
    this.data.personal.accent = value;
    this.updateStyleControls();
    this.commit();
  },

  // Düzenlenmemiş bir örnek yüklüyken dil değişirse örnek de öbür dilde yüklenir;
  // kullanıcının kendi yazdığı metne dokunulmaz.
  setLang(lang) {
    const { personal, size, layout } = this.data;
    const untouched = this.untouchedExample();
    if (untouched) {
      this.data = { ...exampleData(untouched, lang), size, layout };
      Object.assign(this.data.personal, { photo: personal.photo, accent: personal.accent });
      this.refreshEditor();
    }
    this.data.lang = lang;
    this.updateStyleControls();
    this.commit();
  },

  updateStyleControls() {
    const { accent } = this.data.personal;
    $$('[data-action="theme"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === this.theme)));
    $$('[data-action="size"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === this.data.size)));
    $$('[data-action="accent"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === accent)));
    $$('[data-action="lang"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.value === this.data.lang)));
    $('#cv-accent').value = accent || THEMES[this.theme].accent;
    $('#theme-note').textContent = THEMES[this.theme].note;
    $('#lang-hint').hidden = this.data.lang !== 'en';
  },

  /* --- Editör --- */
  refreshEditor() {
    $$('[data-personal]').forEach((el) => {
      el.value = this.data.personal[el.dataset.personal];
      this.setFieldError(el, '');
    });
    $$('[data-text]').forEach((el) => { el.value = this.data[el.dataset.text]; });
    this.updateStyleControls();
    this.updatePhotoPreview();
    this.updateSummaryCount();
    Object.keys(LISTS).forEach((type) => this.renderList(type));
    this.renderLayoutPanel();
  },

  renderList(type) {
    const { fields, noun } = LISTS[type];
    const items = this.data[type];
    $(`[data-list="${type}"]`).innerHTML = items.map((item, i) => {
      const inputs = fields.map(({ key, label, placeholder = '', multiline, options, hint }) => {
        const id = `${type}-${i}-${key}`;
        const attrs = `id="${id}" data-type="${type}" data-index="${i}" data-field="${key}"`;
        let control;
        if (options) {
          control = `<select ${attrs}>${options.map(([v, text]) => `<option value="${v}"${item[key] === v ? ' selected' : ''}>${text}</option>`).join('')}</select>`;
        } else if (multiline) {
          // Baştaki satır sonu HTML ayrıştırıcısı tarafından yutulduğu için bilinçli eklenir.
          control = `<textarea ${attrs} rows="4" placeholder="${escapeHtml(placeholder)}">\n${escapeHtml(item[key])}</textarea>`;
        } else {
          control = `<input type="text" ${attrs} value="${escapeHtml(item[key])}" placeholder="${escapeHtml(placeholder)}">`;
        }
        return `<div class="form-group"><label for="${id}">${label}</label>${control}${hint ? `<small class="field-hint">${hint}</small>` : ''}</div>`;
      }).join('');
      const common = `data-type="${type}" data-index="${i}"`;
      const name = `${i + 1}. ${noun.toLocaleLowerCase('tr')}`;
      return `<div class="list-item" role="group" aria-label="${name}">
        <div class="list-item-head">
          <strong class="list-item-title">${escapeHtml(this.itemHeading(type, i))}</strong>
          <button type="button" class="icon-btn" data-action="move-item" data-direction="-1" ${common} ${i === 0 ? 'disabled' : ''} aria-label="${name}: yukarı taşı">↑</button>
          <button type="button" class="icon-btn" data-action="move-item" data-direction="1" ${common} ${i === items.length - 1 ? 'disabled' : ''} aria-label="${name}: aşağı taşı">↓</button>
          <button type="button" class="btn-remove" data-action="remove-item" ${common} aria-label="${name}: sil">Sil</button>
        </div>
        ${inputs}
      </div>`;
    }).join('');
    this.updateBadges();
  },

  itemHeading(type, index) {
    const { fields, noun } = LISTS[type];
    return this.data[type][index][fields[0].key].trim() || `${index + 1}. ${noun}`;
  },

  updateItemHeading(el, type, index) {
    const heading = $('.list-item-title', el.closest('.list-item'));
    if (heading) heading.textContent = this.itemHeading(type, Number(index));
  },

  updateBadges() {
    $$('[data-badge]').forEach((badge) => {
      const type = badge.dataset.badge;
      const count = Array.isArray(this.data[type]) ? this.data[type].length : toLines(this.data[type]).length;
      badge.textContent = count || '';
    });
  },

  updateSummaryCount() {
    const length = this.data.personal.summary.trim().length;
    $('#summary-count').textContent = length ? `${length} karakter` : '2-4 cümle yeterlidir.';
  },

  addItem(type) {
    const item = Object.fromEntries(LISTS[type].fields.map(({ key }) => [key, '']));
    if (type === 'customSections') Object.assign(item, { id: newCustomId(), column: 'main' });
    this.data[type].push(item);
    this.afterListChange(type);
    focusField($(`#${type}-${this.data[type].length - 1}-${LISTS[type].fields[0].key}`));
  },

  removeItem(type, index) {
    const heading = this.itemHeading(type, index);
    this.rememberForUndo();
    this.data[type].splice(index, 1);
    this.afterListChange(type);
    this.toast(`"${heading}" silindi.`, true);
  },

  moveItem(type, index, direction) {
    const items = this.data[type];
    const target = index + direction;
    if (target < 0 || target >= items.length) return;
    [items[index], items[target]] = [items[target], items[index]];
    this.afterListChange(type);
    this.keepFocus($(`[data-list="${type}"]`), `[data-action="move-item"][data-index="${target}"]`, direction);
  },

  afterListChange(type) {
    this.renderList(type);
    if (type === 'customSections') {
      normalizeLayout(this.data);
      this.renderLayoutPanel();
    }
    this.commit();
  },

  // Sıralama düğmesi yeniden çizildikten sonra klavye odağını aynı öğede tutar.
  keepFocus(root, selector, direction) {
    const same = $(`${selector}[data-direction="${direction}"]`, root);
    (same && !same.disabled ? same : $(`${selector}[data-direction="${-direction}"]`, root))?.focus();
  },

  /* --- Bölüm sırası ve görünürlük --- */
  renderLayoutPanel() {
    const labelOf = (key) => SECTIONS[key]?.label || this.data.customSections.find((s) => s.id === key)?.title.trim() || 'Adsız bölüm';
    const rows = (order) => order.map((key, i) => {
      const label = escapeHtml(labelOf(key));
      return `<li class="layout-row">
        <label><input type="checkbox" data-section="${key}" ${this.data.layout.hidden[key] ? '' : 'checked'}> ${label}</label>
        <button type="button" class="icon-btn" data-action="move-section" data-value="${key}" data-direction="-1" ${i === 0 ? 'disabled' : ''} aria-label="${label}: yukarı taşı">↑</button>
        <button type="button" class="icon-btn" data-action="move-section" data-value="${key}" data-direction="1" ${i === order.length - 1 ? 'disabled' : ''} aria-label="${label}: aşağı taşı">↓</button>
      </li>`;
    }).join('');
    $('#layout-panel').innerHTML = `
      <h3>Ana sütun</h3><ul>${rows(this.data.layout.mainOrder)}</ul>
      <h3>Yan sütun</h3><ul>${rows(this.data.layout.sideOrder)}</ul>`;
  },

  moveSection(key, direction) {
    const { mainOrder, sideOrder } = this.data.layout;
    const order = mainOrder.includes(key) ? mainOrder : sideOrder;
    const index = order.indexOf(key);
    const target = index + direction;
    if (index === -1 || target < 0 || target >= order.length) return;
    [order[index], order[target]] = [order[target], order[index]];
    this.renderLayoutPanel();
    this.commit();
    this.keepFocus($('#layout-panel'), `[data-value="${key}"]`, direction);
  },

  /* --- Alan ipuçları --- */
  validateField(el) {
    const value = el.value?.trim();
    if (el.dataset?.personal === 'email') this.setFieldError(el, value && !isEmail(value) ? 'E-posta adresi eksik görünüyor.' : '');
    if (el.dataset?.personal === 'phone') this.setFieldError(el, value && !isPhone(value) ? 'Telefon numarasını kontrol edin.' : '');
  },

  setFieldError(el, message) {
    const error = document.getElementById(`${el.id}-error`);
    if (!error) return;
    error.textContent = message;
    if (message) el.setAttribute('aria-invalid', 'true');
    else el.removeAttribute('aria-invalid');
  },

  /* --- Fotoğraf --- */
  handlePhoto(input) {
    const file = input.files[0];
    input.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return this.toast('Lütfen bir görsel dosyası seçin.');
    if (file.size > 10 * 1024 * 1024) return this.toast('Görsel 10 MB\'tan küçük olmalı.');

    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onerror = () => {
      URL.revokeObjectURL(url);
      this.toast('Bu görsel açılamadı. JPG veya PNG deneyin.');
    };
    img.onload = () => {
      const size = 400;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      // JPEG saydamlık taşımaz; zemin doldurulmazsa saydam PNG'ler siyah çıkar.
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, size, size);
      const scale = Math.max(size / img.width, size / img.height);
      const width = img.width * scale;
      const height = img.height * scale;
      ctx.drawImage(img, (size - width) / 2, (size - height) / 2, width, height);
      URL.revokeObjectURL(url);
      this.data.personal.photo = canvas.toDataURL('image/jpeg', 0.88);
      this.updatePhotoPreview();
      this.commit();
    };
    img.src = url;
  },

  updatePhotoPreview() {
    const { photo } = this.data.personal;
    const img = $('#photo-thumb');
    if (photo) img.src = photo;
    else img.removeAttribute('src');
    img.hidden = !photo;
    $('#photo-empty').hidden = Boolean(photo);
    $('#photo-remove').hidden = !photo;
  },

  /* --- Örnek CV'ler --- */
  renderExamples() {
    $('#examples-list').innerHTML = EXAMPLES.map(({ id, label, note }) => `<li>
      <button type="button" class="example-card" data-action="example" data-value="${id}"><strong>${label}</strong><span>${note}</span></button>
    </li>`).join('');
  },

  // Ekrandaki CV, hiç değiştirilmemiş bir örnekse o örneği döndürür.
  untouchedExample() {
    return EXAMPLES.find((example) => contentOf(exampleData(example, this.data.lang)) === contentOf(this.data));
  },

  openExamples() {
    $('#examples-replace-note').hidden = !hasContent(this.data) || Boolean(this.untouchedExample());
    $('#examples-lang').textContent = this.data.lang === 'en' ? 'İngilizce' : 'Türkçe';
    $('#examples-dialog').showModal();
  },

  loadExample(id) {
    const example = EXAMPLES.find((item) => item.id === id);
    $('#examples-dialog').close();
    this.replaceData(exampleData(example, this.data.lang), `"${example.label}" örneği yüklendi. Bilgileri kendinizinkilerle değiştirin.`);
    window.scrollTo(0, 0);
  },

  /* --- Toplu değişiklikler ve geri alma --- */
  replaceData(data, message, theme = this.theme) {
    const canUndo = hasContent(this.data);
    if (canUndo) this.rememberForUndo();
    this.data = data;
    this.theme = theme;
    this.refreshEditor();
    this.commit();
    this.toast(message, canUndo);
  },

  rememberForUndo() {
    this.undoState = JSON.stringify({ data: this.data, theme: this.theme });
  },

  undo() {
    if (!this.undoState) return;
    const { data, theme } = JSON.parse(this.undoState);
    this.undoState = null;
    this.data = migrate(data);
    this.theme = theme;
    this.refreshEditor();
    this.commit();
    this.toast('Geri alındı.');
  },

  toast(message, withUndo = false) {
    const box = $('#toast');
    $('#toast-text').textContent = message;
    $('#toast-undo').hidden = !withUndo;
    box.classList.add('is-visible');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => box.classList.remove('is-visible'), withUndo ? 10000 : 5000);
  },

  /* --- Yedekleme --- */
  exportJSON() {
    if (!hasContent(this.data)) return this.toast('Yedeklenecek bilgi yok.');
    const blob = new Blob([JSON.stringify({ ...this.data, theme: this.theme }, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${this.fileTitle()} yedek.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  },

  async importJSON(input) {
    const file = input.files[0];
    if (!file) return;
    let parsed = null;
    try {
      parsed = JSON.parse(await file.text());
    } catch { /* aşağıda ortak hata mesajı gösterilir */ }
    input.value = '';
    // Alakasız bir dosya, mevcut CV'yi sessizce boş veriyle ezmemeli.
    const imported = migrate(parsed);
    if (!hasContent(imported)) return this.toast('Bu dosya bir CV yedeği değil. Bu araçtan indirdiğiniz JSON dosyasını seçin.');
    const theme = Object.hasOwn(THEMES, toText(parsed.theme)) ? parsed.theme : this.theme;
    this.replaceData(imported, 'Yedek yüklendi.', theme);
  },

  /* --- PDF --- */
  fileTitle() {
    const { name, surname } = this.data.personal;
    const fullName = `${name} ${surname}`.replace(/[\\/:*?"<>|\s]+/g, ' ').trim();
    return fullName ? `${fullName} - CV` : 'CV';
  },

  async print() {
    if (!hasContent(this.data)) {
      this.setView('edit');
      this.toast('Önce bilgilerinizi girin.');
      focusField($('#cv-name'));
      return;
    }
    await document.fonts?.ready;
    window.print();
  }
};

document.addEventListener('DOMContentLoaded', () => app.init());
