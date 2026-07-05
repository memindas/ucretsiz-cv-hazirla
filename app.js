const SECTION_LABELS = {
  summary: 'Profil Özeti',
  experience: 'İş Deneyimi',
  education: 'Eğitim',
  projects: 'Projeler',
  certificates: 'Sertifikalar',
  skills: 'Yetenekler',
  languages: 'Yabancı Diller',
  references: 'Referanslar'
};

const MAIN_KEYS = ['summary', 'experience', 'education', 'projects', 'certificates'];
const SIDE_KEYS = ['skills', 'languages', 'references'];

const SAMPLE_DATA = {
  personal: {
    name: 'Ayşe', surname: 'Yılmaz', title: 'Yazılım Mühendisi',
    email: 'ayse.yilmaz@ornek.com', phone: '0555 123 45 67',
    location: 'İstanbul, Türkiye', linkedin: 'linkedin.com/in/ayseyilmaz',
    summary: '5 yıllık web geliştirme deneyimine sahip, kullanıcı odaklı ve performans takıntılı bir yazılım mühendisiyim. Ekip içinde mentorluk yapmaktan ve karmaşık problemleri sade çözümlere indirgemekten keyif alırım.',
    photo: '', accent: '#3b82f6'
  },
  experience: [
    { role: 'Kıdemli Yazılım Mühendisi', company: 'Teknoloji A.Ş.', date: '2022 - Devam', desc: 'Mikroservis mimarisine geçişi yönetti, ekibin dağıtım süresini %40 azalttı.' },
    { role: 'Yazılım Mühendisi', company: 'Yazılım Ltd.', date: '2019 - 2022', desc: 'Müşteri panelinin ön yüzünü sıfırdan geliştirdi, aylık 200bin kullanıcıya hizmet verdi.' }
  ],
  education: [
    { degree: 'Bilgisayar Mühendisliği (Lisans)', school: 'İstanbul Teknik Üniversitesi', date: '2015 - 2019' }
  ],
  skills: 'JavaScript\nReact\nNode.js\nProje Yönetimi',
  languages: 'İngilizce (İleri)\nAlmanca (Başlangıç)',
  projects: [
    { name: 'Açık Kaynak Görev Yöneticisi', date: '2023', link: 'github.com/ayseyilmaz/gorev-yoneticisi', desc: 'Takım içi görev takibi için React ve Node.js ile geliştirilmiş açık kaynak araç, 500+ yıldız.' }
  ],
  certificates: [
    { name: 'AWS Certified Developer', issuer: 'Amazon Web Services', date: '2023' }
  ],
  references: [
    { name: 'Mehmet Demir', role: 'Teknoloji A.Ş. — Ekip Lideri', contact: 'mehmet.demir@ornek.com' }
  ],
  customSections: [],
  layout: {
    mainOrder: [...MAIN_KEYS],
    sideOrder: [...SIDE_KEYS],
    hidden: {}
  }
};

function emptyData() {
  return {
    personal: { name: '', surname: '', title: '', email: '', phone: '', location: '', linkedin: '', summary: '', photo: '', accent: '#3b82f6' },
    experience: [],
    education: [],
    skills: '',
    languages: '',
    projects: [],
    certificates: [],
    references: [],
    customSections: [],
    layout: { mainOrder: [...MAIN_KEYS], sideOrder: [...SIDE_KEYS], hidden: {} }
  };
}

// Eski kayıtları (yeni alanlar eklenmeden önce localStorage'a yazılmış CV'ler) kırmadan tamamlar.
function migrate(raw) {
  const base = emptyData();
  if (!raw || typeof raw !== 'object') return base;
  const merged = base;
  merged.personal = { ...base.personal, ...(raw.personal || {}) };
  merged.experience = Array.isArray(raw.experience) ? raw.experience : [];
  merged.education = Array.isArray(raw.education) ? raw.education : [];
  merged.skills = typeof raw.skills === 'string' ? raw.skills : '';
  merged.languages = typeof raw.languages === 'string' ? raw.languages : '';
  merged.projects = Array.isArray(raw.projects) ? raw.projects : [];
  merged.certificates = Array.isArray(raw.certificates) ? raw.certificates : [];
  merged.references = Array.isArray(raw.references) ? raw.references : [];
  merged.customSections = Array.isArray(raw.customSections) ? raw.customSections : [];
  const rawLayout = raw.layout || {};
  const mainOrder = Array.isArray(rawLayout.mainOrder) ? rawLayout.mainOrder.filter(k => MAIN_KEYS.includes(k)) : [];
  const sideOrder = Array.isArray(rawLayout.sideOrder) ? rawLayout.sideOrder.filter(k => SIDE_KEYS.includes(k)) : [];
  MAIN_KEYS.forEach(k => { if (!mainOrder.includes(k)) mainOrder.push(k); });
  SIDE_KEYS.forEach(k => { if (!sideOrder.includes(k)) sideOrder.push(k); });
  merged.layout = {
    mainOrder,
    sideOrder,
    hidden: (rawLayout.hidden && typeof rawLayout.hidden === 'object') ? rawLayout.hidden : {}
  };
  return merged;
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

const app = {
  data: emptyData(),

  init() {
    const saved = localStorage.getItem('ucretsizCV_data');
    if (saved) {
      try {
        this.data = migrate(JSON.parse(saved));
      } catch (e) {
        console.error('Local storage error', e);
        this.data = emptyData();
      }
    }

    const themeBtns = document.querySelectorAll('.theme-btn');
    const cvDoc = document.getElementById('cv-preview');

    themeBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        themeBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const themeClass = e.target.getAttribute('data-theme');
        cvDoc.className = `cv-document ${themeClass}`;
        localStorage.setItem('ucretsizCV_theme', themeClass);
      });
    });

    const savedTheme = localStorage.getItem('ucretsizCV_theme');
    if (savedTheme) {
      const btn = document.querySelector(`.theme-btn[data-theme="${savedTheme}"]`);
      if (btn) btn.click();
    }

    this.populateInputs();
    this.renderLists();
    this.renderLayoutPanel();
    this.render();
    this.initMobileToggle();
  },

  initMobileToggle() {
    const toggle = document.getElementById('mobile-editor-toggle');
    const panel = document.querySelector('.editor-panel');
    if (!toggle || !panel) return;
    toggle.addEventListener('click', () => {
      panel.classList.toggle('mobile-open');
      toggle.setAttribute('aria-expanded', panel.classList.contains('mobile-open') ? 'true' : 'false');
    });
  },

  populateInputs() {
    document.getElementById('cv-name').value = this.data.personal.name || '';
    document.getElementById('cv-surname').value = this.data.personal.surname || '';
    document.getElementById('cv-title').value = this.data.personal.title || '';
    document.getElementById('cv-email').value = this.data.personal.email || '';
    document.getElementById('cv-phone').value = this.data.personal.phone || '';
    document.getElementById('cv-location').value = this.data.personal.location || '';
    document.getElementById('cv-linkedin').value = this.data.personal.linkedin || '';
    document.getElementById('cv-summary').value = this.data.personal.summary || '';
    document.getElementById('cv-skills').value = this.data.skills || '';
    document.getElementById('cv-languages').value = this.data.languages || '';
    document.getElementById('cv-accent').value = this.data.personal.accent || '#3b82f6';
    this.updatePhotoPreview();
  },

  update() {
    this.data.personal.name = document.getElementById('cv-name').value;
    this.data.personal.surname = document.getElementById('cv-surname').value;
    this.data.personal.title = document.getElementById('cv-title').value;
    this.data.personal.email = document.getElementById('cv-email').value;
    this.data.personal.phone = document.getElementById('cv-phone').value;
    this.data.personal.location = document.getElementById('cv-location').value;
    this.data.personal.linkedin = document.getElementById('cv-linkedin').value;
    this.data.personal.summary = document.getElementById('cv-summary').value;
    this.data.skills = document.getElementById('cv-skills').value;
    this.data.languages = document.getElementById('cv-languages').value;

    this.save();
    this.render();
  },

  updateAccent(value) {
    this.data.personal.accent = value || '#3b82f6';
    this.save();
    this.render();
  },

  // --- Fotoğraf ---
  handlePhoto(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert('Lütfen bir görsel dosyası seçin.');
      input.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert('Görsel 5 MB\'tan küçük olmalı.');
      input.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const size = 400;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const scale = Math.max(size / img.width, size / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
        this.data.personal.photo = canvas.toDataURL('image/jpeg', 0.85);
        this.updatePhotoPreview();
        this.save();
        this.render();
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
    input.value = '';
  },

  removePhoto() {
    this.data.personal.photo = '';
    this.updatePhotoPreview();
    this.save();
    this.render();
  },

  updatePhotoPreview() {
    const wrap = document.getElementById('photo-input-preview');
    const removeBtn = document.getElementById('photo-remove-btn');
    if (!wrap) return;
    if (this.data.personal.photo) {
      wrap.innerHTML = `<img src="${this.data.personal.photo}" alt="Yüklenen fotoğraf önizlemesi">`;
      if (removeBtn) removeBtn.style.display = 'inline-block';
    } else {
      wrap.innerHTML = '<span class="photo-placeholder">Fotoğraf yok</span>';
      if (removeBtn) removeBtn.style.display = 'none';
    }
  },

  // --- Dinamik listeler (deneyim / eğitim / proje / sertifika / referans) ---
  updateItem(type, index, field, value) {
    if (this.data[type] && this.data[type][index]) {
      this.data[type][index][field] = value;
      this.save();
      this.render();
    }
  },

  removeItem(type, index) {
    if (this.data[type]) {
      this.data[type].splice(index, 1);
      this.save();
      this.renderLists();
      this.render();
    }
  },

  addExperience() {
    this.data.experience.push({ role: '', company: '', date: '', desc: '' });
    this.save();
    this.renderLists();
    this.render();
  },

  addEducation() {
    this.data.education.push({ degree: '', school: '', date: '' });
    this.save();
    this.renderLists();
    this.render();
  },

  addProject() {
    this.data.projects.push({ name: '', date: '', link: '', desc: '' });
    this.save();
    this.renderLists();
    this.render();
  },

  addCertificate() {
    this.data.certificates.push({ name: '', issuer: '', date: '' });
    this.save();
    this.renderLists();
    this.render();
  },

  addReference() {
    this.data.references.push({ name: '', role: '', contact: '' });
    this.save();
    this.renderLists();
    this.render();
  },

  renderLists() {
    const expList = document.getElementById('exp-list');
    expList.innerHTML = '';
    this.data.experience.forEach((exp, i) => {
      expList.innerHTML += `
        <div class="dynamic-item">
          <div class="form-group"><label>Pozisyon</label><input type="text" value="${escapeHtml(exp.role)}" oninput="app.updateItem('experience', ${i}, 'role', this.value)"></div>
          <div class="form-group"><label>Şirket</label><input type="text" value="${escapeHtml(exp.company)}" oninput="app.updateItem('experience', ${i}, 'company', this.value)"></div>
          <div class="form-group"><label>Tarih</label><input type="text" value="${escapeHtml(exp.date)}" placeholder="2020 - Devam" oninput="app.updateItem('experience', ${i}, 'date', this.value)"></div>
          <div class="form-group"><label>Açıklama</label><textarea rows="3" oninput="app.updateItem('experience', ${i}, 'desc', this.value)">${escapeHtml(exp.desc)}</textarea></div>
          <button class="btn-remove" onclick="app.removeItem('experience', ${i})">Sil</button>
        </div>
      `;
    });

    const eduList = document.getElementById('edu-list');
    eduList.innerHTML = '';
    this.data.education.forEach((edu, i) => {
      eduList.innerHTML += `
        <div class="dynamic-item">
          <div class="form-group"><label>Bölüm / Derece</label><input type="text" value="${escapeHtml(edu.degree)}" oninput="app.updateItem('education', ${i}, 'degree', this.value)"></div>
          <div class="form-group"><label>Okul</label><input type="text" value="${escapeHtml(edu.school)}" oninput="app.updateItem('education', ${i}, 'school', this.value)"></div>
          <div class="form-group"><label>Tarih</label><input type="text" value="${escapeHtml(edu.date)}" placeholder="2016 - 2020" oninput="app.updateItem('education', ${i}, 'date', this.value)"></div>
          <button class="btn-remove" onclick="app.removeItem('education', ${i})">Sil</button>
        </div>
      `;
    });

    const projList = document.getElementById('proj-list');
    if (projList) {
      projList.innerHTML = '';
      this.data.projects.forEach((p, i) => {
        projList.innerHTML += `
          <div class="dynamic-item">
            <div class="form-group"><label>Proje Adı</label><input type="text" value="${escapeHtml(p.name)}" oninput="app.updateItem('projects', ${i}, 'name', this.value)"></div>
            <div class="form-group"><label>Bağlantı</label><input type="text" value="${escapeHtml(p.link)}" placeholder="github.com/kullanici/proje" oninput="app.updateItem('projects', ${i}, 'link', this.value)"></div>
            <div class="form-group"><label>Tarih</label><input type="text" value="${escapeHtml(p.date)}" placeholder="2023" oninput="app.updateItem('projects', ${i}, 'date', this.value)"></div>
            <div class="form-group"><label>Açıklama</label><textarea rows="3" oninput="app.updateItem('projects', ${i}, 'desc', this.value)">${escapeHtml(p.desc)}</textarea></div>
            <button class="btn-remove" onclick="app.removeItem('projects', ${i})">Sil</button>
          </div>
        `;
      });
    }

    const certList = document.getElementById('cert-list');
    if (certList) {
      certList.innerHTML = '';
      this.data.certificates.forEach((c, i) => {
        certList.innerHTML += `
          <div class="dynamic-item">
            <div class="form-group"><label>Sertifika Adı</label><input type="text" value="${escapeHtml(c.name)}" oninput="app.updateItem('certificates', ${i}, 'name', this.value)"></div>
            <div class="form-group"><label>Veren Kurum</label><input type="text" value="${escapeHtml(c.issuer)}" oninput="app.updateItem('certificates', ${i}, 'issuer', this.value)"></div>
            <div class="form-group"><label>Tarih</label><input type="text" value="${escapeHtml(c.date)}" placeholder="2023" oninput="app.updateItem('certificates', ${i}, 'date', this.value)"></div>
            <button class="btn-remove" onclick="app.removeItem('certificates', ${i})">Sil</button>
          </div>
        `;
      });
    }

    const refList = document.getElementById('ref-list');
    if (refList) {
      refList.innerHTML = '';
      this.data.references.forEach((r, i) => {
        refList.innerHTML += `
          <div class="dynamic-item">
            <div class="form-group"><label>Ad Soyad</label><input type="text" value="${escapeHtml(r.name)}" oninput="app.updateItem('references', ${i}, 'name', this.value)"></div>
            <div class="form-group"><label>Unvan / Şirket</label><input type="text" value="${escapeHtml(r.role)}" oninput="app.updateItem('references', ${i}, 'role', this.value)"></div>
            <div class="form-group"><label>İletişim</label><input type="text" value="${escapeHtml(r.contact)}" placeholder="e-posta veya telefon" oninput="app.updateItem('references', ${i}, 'contact', this.value)"></div>
            <button class="btn-remove" onclick="app.removeItem('references', ${i})">Sil</button>
          </div>
        `;
      });
    }
  },

  // --- Bölüm düzeni: sırala / göster-gizle / özel bölümler ---
  toggleSectionVisible(key, visible) {
    this.data.layout.hidden[key] = !visible;
    this.save();
    this.render();
  },

  moveSection(column, key, direction) {
    const order = column === 'main' ? this.data.layout.mainOrder : this.data.layout.sideOrder;
    const idx = order.indexOf(key);
    const swapWith = idx + direction;
    if (idx === -1 || swapWith < 0 || swapWith >= order.length) return;
    [order[idx], order[swapWith]] = [order[swapWith], order[idx]];
    this.save();
    this.renderLayoutPanel();
    this.render();
  },

  addCustomSection() {
    const title = (document.getElementById('custom-section-title').value || '').trim();
    const column = document.getElementById('custom-section-column').value;
    if (!title) {
      alert('Lütfen bölüm için bir başlık girin.');
      return;
    }
    this.data.customSections.push({ id: `custom-${Date.now()}`, title, column, content: '' });
    document.getElementById('custom-section-title').value = '';
    this.save();
    this.renderLayoutPanel();
    this.render();
  },

  updateCustomSection(id, field, value) {
    const section = this.data.customSections.find(s => s.id === id);
    if (!section) return;
    section[field] = value;
    this.save();
    this.render();
  },

  removeCustomSection(id) {
    this.data.customSections = this.data.customSections.filter(s => s.id !== id);
    this.save();
    this.renderLayoutPanel();
    this.render();
  },

  renderLayoutPanel() {
    const panel = document.getElementById('layout-panel');
    if (!panel) return;
    const hidden = this.data.layout.hidden || {};

    const rowFor = (column, key, idx, len) => `
      <div class="layout-row">
        <label class="layout-check">
          <input type="checkbox" ${hidden[key] ? '' : 'checked'} onchange="app.toggleSectionVisible('${key}', this.checked)">
          ${SECTION_LABELS[key]}
        </label>
        <div class="layout-arrows">
          <button type="button" ${idx === 0 ? 'disabled' : ''} onclick="app.moveSection('${column}', '${key}', -1)" aria-label="Yukarı taşı">&uarr;</button>
          <button type="button" ${idx === len - 1 ? 'disabled' : ''} onclick="app.moveSection('${column}', '${key}', 1)" aria-label="Aşağı taşı">&darr;</button>
        </div>
      </div>`;

    const mainRows = this.data.layout.mainOrder.map((k, i, arr) => rowFor('main', k, i, arr.length)).join('');
    const sideRows = this.data.layout.sideOrder.map((k, i, arr) => rowFor('side', k, i, arr.length)).join('');

    const customRows = this.data.customSections.map(s => `
      <div class="layout-row-custom">
        <div class="layout-row">
          <span class="layout-custom-title">${escapeHtml(s.title)} <em>(${s.column === 'side' ? 'yan sütun' : 'ana sütun'})</em></span>
          <button type="button" class="btn-remove" onclick="app.removeCustomSection('${s.id}')">Sil</button>
        </div>
        <div class="form-group">
          <label>Her satıra bir madde yazın</label>
          <textarea id="custom-content-${s.id}" rows="3" oninput="app.updateCustomSection('${s.id}', 'content', this.value)"></textarea>
        </div>
      </div>`).join('');

    panel.innerHTML = `
      <p class="layout-hint">Bölümleri göster/gizle veya sıralarını değiştirin.</p>
      <h4>Ana Sütun</h4>
      ${mainRows}
      <h4>Yan Sütun</h4>
      ${sideRows}
      ${this.data.customSections.length ? `<h4>Özel Bölümler</h4>${customRows}` : ''}
      <div class="custom-section-adder">
        <h4>Özel Bölüm Ekle</h4>
        <div class="form-group"><label>Başlık</label><input type="text" id="custom-section-title" placeholder="Örn: Yayınlar"></div>
        <div class="form-group">
          <label>Sütun</label>
          <select id="custom-section-column">
            <option value="main">Ana Sütun</option>
            <option value="side">Yan Sütun</option>
          </select>
        </div>
        <button class="btn-add" type="button" onclick="app.addCustomSection()">+ Bölüm Ekle</button>
      </div>
    `;

    if (this.data.customSections.length) {
      this.data.customSections.forEach(s => {
        const ta = document.getElementById(`custom-content-${s.id}`);
        if (ta) ta.value = s.content;
      });
    }
  },

  // --- Örnek veri / JSON içe-dışa aktarma ---
  fillSample() {
    const hasData = this.data.personal.name || this.data.personal.surname || this.data.experience.length || this.data.education.length;
    if (hasData && !confirm('Mevcut verileriniz örnek verilerle değiştirilecek. Devam edilsin mi?')) return;
    this.data = migrate(JSON.parse(JSON.stringify(SAMPLE_DATA)));
    this.populateInputs();
    this.renderLists();
    this.renderLayoutPanel();
    this.save();
    this.render();
  },

  exportJSON() {
    const blob = new Blob([JSON.stringify(this.data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const nameSlug = (this.data.personal.surname || 'cv').toLowerCase().replace(/[^a-z0-9ığüşöç]+/gi, '-');
    a.href = url;
    a.download = `${nameSlug}-yedek.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  },

  importJSON(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        this.data = migrate(parsed);
        this.populateInputs();
        this.renderLists();
        this.renderLayoutPanel();
        this.save();
        this.render();
      } catch (err) {
        alert('Dosya okunamadı. Lütfen bu araçtan dışa aktarılmış bir JSON dosyası seçin.');
      }
    };
    reader.readAsText(file);
    input.value = '';
  },

  render() {
    const p = this.data.personal;

    document.getElementById('render-name').textContent = p.name || 'Ad';
    document.getElementById('render-surname').textContent = p.surname || 'Soyad';
    document.getElementById('render-title').textContent = p.title || 'Ünvan';

    document.getElementById('render-email').textContent = p.email || 'ornek@mail.com';
    document.getElementById('render-phone').textContent = p.phone || '0555 123 4567';
    document.getElementById('render-location').textContent = p.location || 'Şehir, Ülke';
    document.getElementById('render-linkedin').textContent = p.linkedin || 'linkedin.com/in/';

    const cvDoc = document.getElementById('cv-preview');
    cvDoc.style.setProperty('--cv-accent', p.accent || '#3b82f6');

    const photoBox = document.getElementById('render-photo');
    if (photoBox) {
      if (p.photo) {
        photoBox.innerHTML = `<img src="${p.photo}" alt="${escapeHtml(p.name)} ${escapeHtml(p.surname)} fotoğrafı">`;
        photoBox.style.display = '';
      } else {
        photoBox.innerHTML = '';
        photoBox.style.display = 'none';
      }
    }

    // Profil özeti
    const sumEl = document.getElementById('render-summary');
    const hasSummary = p.summary && p.summary.trim();
    sumEl.innerHTML = hasSummary ? p.summary.replace(/\n/g, '<br>').replace(/</g, '&lt;') : 'Kariyer özetiniz burada görünecek.';

    // İş deneyimi
    const expEl = document.getElementById('render-experience');
    if (this.data.experience.length === 0) {
      expEl.innerHTML = '<p class="cv-empty-hint">Henüz deneyim eklenmedi.</p>';
    } else {
      expEl.innerHTML = this.data.experience.map(e => `
        <div class="cv-item">
          <div class="cv-item-header">
            <span class="cv-item-title">${escapeHtml(e.role) || '-'}</span>
            <span class="cv-item-date">${escapeHtml(e.date)}</span>
          </div>
          <div class="cv-item-subtitle">${escapeHtml(e.company) || '-'}</div>
          <div class="cv-item-desc">${escapeHtml(e.desc).replace(/\n/g, '<br>')}</div>
        </div>`).join('');
    }

    // Eğitim
    const eduEl = document.getElementById('render-education');
    if (this.data.education.length === 0) {
      eduEl.innerHTML = '<p class="cv-empty-hint">Henüz eğitim eklenmedi.</p>';
    } else {
      eduEl.innerHTML = this.data.education.map(e => `
        <div class="cv-item">
          <div class="cv-item-header">
            <span class="cv-item-title">${escapeHtml(e.degree) || '-'}</span>
            <span class="cv-item-date">${escapeHtml(e.date)}</span>
          </div>
          <div class="cv-item-subtitle">${escapeHtml(e.school) || '-'}</div>
        </div>`).join('');
    }

    // Projeler
    const projEl = document.getElementById('render-projects');
    if (projEl) {
      if (this.data.projects.length === 0) {
        projEl.innerHTML = '<p class="cv-empty-hint">Henüz proje eklenmedi.</p>';
      } else {
        projEl.innerHTML = this.data.projects.map(pr => `
          <div class="cv-item">
            <div class="cv-item-header">
              <span class="cv-item-title">${escapeHtml(pr.name) || '-'}</span>
              <span class="cv-item-date">${escapeHtml(pr.date)}</span>
            </div>
            ${pr.link ? `<div class="cv-item-subtitle">${escapeHtml(pr.link)}</div>` : ''}
            <div class="cv-item-desc">${escapeHtml(pr.desc).replace(/\n/g, '<br>')}</div>
          </div>`).join('');
      }
    }

    // Sertifikalar
    const certEl = document.getElementById('render-certificates');
    if (certEl) {
      if (this.data.certificates.length === 0) {
        certEl.innerHTML = '<p class="cv-empty-hint">Henüz sertifika eklenmedi.</p>';
      } else {
        certEl.innerHTML = this.data.certificates.map(c => `
          <div class="cv-item">
            <div class="cv-item-header">
              <span class="cv-item-title">${escapeHtml(c.name) || '-'}</span>
              <span class="cv-item-date">${escapeHtml(c.date)}</span>
            </div>
            <div class="cv-item-subtitle">${escapeHtml(c.issuer) || '-'}</div>
          </div>`).join('');
      }
    }

    // Referanslar
    const refEl = document.getElementById('render-references');
    if (refEl) {
      if (this.data.references.length === 0) {
        refEl.innerHTML = '<p class="cv-empty-hint">Henüz referans eklenmedi.</p>';
      } else {
        refEl.innerHTML = this.data.references.map(r => `
          <div class="cv-item">
            <div class="cv-item-header"><span class="cv-item-title">${escapeHtml(r.name) || '-'}</span></div>
            <div class="cv-item-subtitle">${escapeHtml(r.role) || '-'}</div>
            <div class="cv-item-desc">${escapeHtml(r.contact)}</div>
          </div>`).join('');
      }
    }

    // Yetenekler
    const skillEl = document.getElementById('render-skills');
    const skillArr = (this.data.skills || '').split('\n').map(s => s.trim()).filter(Boolean);
    skillEl.innerHTML = skillArr.map(s => `<li>${escapeHtml(s)}</li>`).join('');

    // Diller
    const langEl = document.getElementById('render-languages');
    const langArr = (this.data.languages || '').split('\n').map(s => s.trim()).filter(Boolean);
    langEl.innerHTML = langArr.map(s => `<li>${escapeHtml(s)}</li>`).join('');

    // Görünürlük + sıralama uygulaması.
    // Sıralama, flexbox `order` yerine gerçek DOM taşımasıyla yapılır: yazdırma/PDF
    // çıktısında flex konteynerlerin sayfa sonlarında bütün bir blok halinde bir
    // sonraki sayfaya atlaması (ör. Akademik temada boş ilk sayfa) bilinen bir
    // Chromium baskı hatasıdır. Düz blok düzeninde bu sorun oluşmaz.
    const hidden = this.data.layout.hidden || {};
    const emptyByDefault = {
      summary: !hasSummary && (p.name || p.surname),
      skills: skillArr.length === 0,
      languages: langArr.length === 0
    };
    const mainContainer = document.querySelector('.cv-main-col');
    this.data.layout.mainOrder.forEach((key) => {
      const el = document.getElementById(`section-${key}`);
      if (!el) return;
      el.style.display = hidden[key] || emptyByDefault[key] ? 'none' : '';
      if (mainContainer) mainContainer.appendChild(el);
    });
    const sideContainer = document.querySelector('.cv-side-col');
    this.data.layout.sideOrder.forEach((key) => {
      const el = document.getElementById(`section-${key}`);
      if (!el) return;
      el.style.display = hidden[key] || emptyByDefault[key] ? 'none' : '';
      if (sideContainer) sideContainer.appendChild(el);
    });

    // Özel bölümler
    document.querySelectorAll('.cv-section-custom').forEach(el => el.remove());
    this.data.customSections.forEach((s) => {
      const container = document.querySelector(s.column === 'side' ? '.cv-side-col' : '.cv-main-col');
      if (!container) return;
      const lines = (s.content || '').split('\n').map(l => l.trim()).filter(Boolean);
      const section = document.createElement('section');
      section.className = 'cv-section cv-section-custom';
      section.innerHTML = `
        <h3 class="cv-section-title">${escapeHtml(s.title)}</h3>
        <div class="cv-section-content">
          ${lines.length ? `<ul class="cv-list">${lines.map(l => `<li>${escapeHtml(l)}</li>`).join('')}</ul>` : '<p class="cv-empty-hint">İçerik eklenmedi.</p>'}
        </div>`;
      container.appendChild(section);
    });
  },

  save() {
    try {
      localStorage.setItem('ucretsizCV_data', JSON.stringify(this.data));
    } catch (e) {
      console.error('Kaydetme hatası (depolama dolu olabilir)', e);
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
