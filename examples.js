'use strict';

/* ==========================================================================
   Mesleğe göre örnek CV'ler. Kişiler ve iş yerleri kurgudur.
   Her örnek Türkçe (tr) ve İngilizce (en) içerik taşır; "person" iki dilde ortaktır.
   Alan adları app.js içindeki veri modeliyle aynıdır.
   ========================================================================== */

const EXAMPLES = [
  {
    id: 'graduate',
    label: 'Yeni mezun',
    note: 'Deneyimi az olanlar için; eğitim, staj ve projeler önde',
    layout: { mainOrder: ['summary', 'education', 'experience', 'projects', 'certificates'] },
    person: { name: 'Elif', surname: 'Şahin', email: 'elif.sahin@ornek.com', phone: '0555 234 56 78', linkedin: 'linkedin.com/in/elifsahin' },
    tr: {
      title: 'İşletme Mezunu', location: 'İzmir, Türkiye',
      summary: 'İşletme bölümünden 2026 yılında mezun oldum. Stajımda satış verilerini raporladım, kulüp etkinliklerinde görev aldım. Pazarlama alanında ilk tam zamanlı işimi arıyorum.',
      education: [
        { degree: 'İşletme (Lisans), 3,42 / 4,00', school: 'Dokuz Eylül Üniversitesi', date: '2022 - 2026' }
      ],
      experience: [
        { role: 'Pazarlama Stajyeri', company: 'Örnek Gıda A.Ş.', date: 'Haz 2025 - Eyl 2025', desc: '- Haftalık satış verilerini Excel\'de raporladı, üç bölge için karşılaştırma tablosu hazırladı.\n- Sosyal medya takviminin hazırlanmasına destek verdi.' },
        { role: 'Kütüphane Görevlisi (Yarı Zamanlı)', company: 'Dokuz Eylül Üniversitesi', date: '2023 - 2025', desc: 'Ödünç alma işlemlerini yürüttü, öğrencilere kaynak aramada yardımcı oldu.' }
      ],
      projects: [
        { name: 'Bitirme Projesi: Kahve Zincirlerinde Müşteri Sadakati', date: '2026', desc: '120 kişilik anketi SPSS ile analiz etti, bulguları bölüm jürisine sundu.' },
        { name: 'Kariyer Günü, Girişimcilik Kulübü', date: '2025', desc: '350 katılımcılı etkinlikte konuşmacılarla iletişimi yürüttü.' }
      ],
      certificates: [{ name: 'Google Analytics Sertifikası', issuer: 'Google', date: '2025' }],
      skills: 'Excel (Pivot Tablo)\nPowerPoint\nSPSS\nCanva\nSunum ve Raporlama',
      languages: 'İngilizce (B2)\nAlmanca (A2)'
    },
    en: {
      title: 'Business Administration Graduate', location: 'Izmir, Türkiye',
      summary: 'Business Administration graduate (2026) looking for a first full-time role in marketing. Reported sales data during an internship and helped organise a large student event.',
      education: [
        { degree: 'BSc in Business Administration, GPA 3.42 / 4.00', school: 'Dokuz Eylül University', date: '2022 - 2026' }
      ],
      experience: [
        { role: 'Marketing Intern', company: 'Örnek Gıda A.Ş. (food producer)', date: 'Jun 2025 - Sep 2025', desc: '- Reported weekly sales data in Excel and built a comparison table for three regions.\n- Supported the planning of the social media calendar.' },
        { role: 'Library Assistant (Part-time)', company: 'Dokuz Eylül University', date: '2023 - 2025', desc: 'Handled book loans and helped students find sources.' }
      ],
      projects: [
        { name: 'Final Project: Customer Loyalty in Coffee Chains', date: '2026', desc: 'Analysed a survey of 120 people in SPSS and presented the findings to the department jury.' },
        { name: 'Career Day, Entrepreneurship Club', date: '2025', desc: 'Managed speaker communication for an event with 350 attendees.' }
      ],
      certificates: [{ name: 'Google Analytics Certification', issuer: 'Google', date: '2025' }],
      skills: 'Excel (Pivot Tables)\nPowerPoint\nSPSS\nCanva\nPresentation and Reporting',
      languages: 'Turkish (Native)\nEnglish (B2)\nGerman (A2)'
    }
  },
  {
    id: 'sales',
    label: 'Satış danışmanı',
    note: 'Mağaza deneyimi, satış hedefi ve ekip desteği',
    person: { name: 'Burak', surname: 'Kaya', email: 'burak.kaya@ornek.com', phone: '0555 345 67 89' },
    tr: {
      title: 'Satış Danışmanı', location: 'Ankara, Türkiye',
      summary: 'Mağaza satışında 6 yıllık deneyimim var. Müşteriyi dinleyip doğru ürüne yönlendirmeyi, satış hedefini ekiple birlikte tutturmayı severim. Kasa, stok ve vitrin düzeni süreçlerini bilirim.',
      experience: [
        { role: 'Kıdemli Satış Danışmanı', company: 'Örnek Giyim Mağazaları', date: '2023 - Devam', desc: '- Kişisel satış hedefini son 12 ayın 10\'unda aştı.\n- Yeni başlayan 5 danışmanın işe alışma sürecini yürüttü.\n- Haftalık stok sayımını ve vitrin düzenini üstlendi.' },
        { role: 'Satış Danışmanı', company: 'Örnek Elektronik Ltd.', date: '2020 - 2023', desc: '- Telefon ve aksesuar reyonunda günde ortalama 60 müşteriyle ilgilendi.\n- Kasa açılış ve kapanışını yaptı, iade işlemlerini takip etti.' }
      ],
      education: [{ degree: 'İşletme Yönetimi (Ön Lisans)', school: 'Anadolu Üniversitesi', date: '2018 - 2020' }],
      certificates: [{ name: 'Etkili Satış Teknikleri', issuer: 'Halk Eğitimi Merkezi', date: '2022' }],
      skills: 'Müşteri İlişkileri\nKasa ve POS Kullanımı\nStok Takibi\nVitrin Düzenleme\nMicrosoft Excel',
      languages: 'İngilizce (Orta)\nArapça (Başlangıç)',
      references: [{ name: 'Selin Arslan', role: 'Örnek Giyim Mağazaları, Mağaza Müdürü', contact: 'selin.arslan@ornek.com' }]
    },
    en: {
      title: 'Sales Associate', location: 'Ankara, Türkiye',
      summary: 'Sales associate with 6 years of retail experience. Listens to customers, matches them with the right product and works with the team to reach sales targets. Experienced in checkout, stock control and window displays.',
      experience: [
        { role: 'Senior Sales Associate', company: 'Örnek Giyim Mağazaları (clothing retailer)', date: '2023 - Present', desc: '- Exceeded the personal sales target in 10 of the last 12 months.\n- Trained 5 new sales associates.\n- Took charge of weekly stock counts and window displays.' },
        { role: 'Sales Associate', company: 'Örnek Elektronik Ltd. (electronics store)', date: '2020 - 2023', desc: '- Served around 60 customers a day in the phone and accessories section.\n- Opened and closed the till and followed up on returns.' }
      ],
      education: [{ degree: 'Associate Degree in Business Management', school: 'Anadolu University', date: '2018 - 2020' }],
      certificates: [{ name: 'Effective Sales Techniques', issuer: 'Public Education Centre', date: '2022' }],
      skills: 'Customer Relations\nCheckout and POS Systems\nStock Control\nVisual Merchandising\nMicrosoft Excel',
      languages: 'Turkish (Native)\nEnglish (Intermediate)\nArabic (Beginner)',
      references: [{ name: 'Selin Arslan', role: 'Store Manager, Örnek Giyim Mağazaları', contact: 'selin.arslan@ornek.com' }]
    }
  },
  {
    id: 'teacher',
    label: 'Öğretmen',
    note: 'Ders yükü, kulüp ve proje çalışmaları',
    person: { name: 'Zeynep', surname: 'Demir', email: 'zeynep.demir@ornek.com', phone: '0555 456 78 90', linkedin: 'linkedin.com/in/zeynepdemir' },
    tr: {
      title: 'İngilizce Öğretmeni', location: 'Bursa, Türkiye',
      summary: 'Yedi yıldır İngilizce öğretiyorum. Derslerimi konuşma pratiği, oyun ve projelerle kurar, öğrenci gelişimini velilerle düzenli paylaşırım.',
      experience: [
        { role: 'İngilizce Öğretmeni', company: 'Özel Örnek Ortaokulu', date: '2022 - Devam', desc: '- 5-8. sınıflarda haftada 24 saat derse girdi.\n- Konuşma kulübünü kurdu, iki yılda 60 öğrenci katıldı.\n- Zümrenin ortak sınavlarının hazırlanmasını koordine etti.' },
        { role: 'İngilizce Öğretmeni', company: 'Örnek Dil Kursu', date: '2019 - 2022', desc: 'A1-B1 düzeyindeki yetişkin gruplarına ders verdi, kur sonu sınavlarını hazırladı.' }
      ],
      education: [{ degree: 'İngilizce Öğretmenliği (Lisans)', school: 'Bursa Uludağ Üniversitesi', date: '2015 - 2019' }],
      projects: [{ name: 'eTwinning: Kültürler Arası Mektuplar', date: '2024', desc: 'Üç ülkeden okullarla yürütülen mektuplaşma projesinde 22 öğrenciye rehberlik etti.' }],
      certificates: [{ name: 'CELTA', issuer: 'Cambridge English', date: '2021' }],
      skills: 'Sınıf Yönetimi\nDers Planlama\nÖlçme ve Değerlendirme\nGoogle Classroom\nKahoot ve Quizlet',
      languages: 'İngilizce (C1)\nFransızca (A2)'
    },
    en: {
      title: 'English Teacher', location: 'Bursa, Türkiye',
      summary: 'English teacher with 7 years of experience. Builds lessons around speaking practice, games and projects, and shares student progress with parents regularly.',
      experience: [
        { role: 'English Teacher', company: 'Özel Örnek Ortaokulu (private middle school)', date: '2022 - Present', desc: '- Teaches 24 hours a week in grades 5 to 8.\n- Founded the speaking club, which 60 students joined in two years.\n- Coordinates the shared exams of the English department.' },
        { role: 'English Teacher', company: 'Örnek Dil Kursu (language school)', date: '2019 - 2022', desc: 'Taught adult groups from A1 to B1 and prepared end-of-course exams.' }
      ],
      education: [{ degree: 'BA in English Language Teaching', school: 'Bursa Uludağ University', date: '2015 - 2019' }],
      projects: [{ name: 'eTwinning: Letters Across Cultures', date: '2024', desc: 'Guided 22 students in a letter exchange project with schools from three countries.' }],
      certificates: [{ name: 'CELTA', issuer: 'Cambridge English', date: '2021' }],
      skills: 'Classroom Management\nLesson Planning\nAssessment\nGoogle Classroom\nKahoot and Quizlet',
      languages: 'Turkish (Native)\nEnglish (C1)\nFrench (A2)'
    }
  },
  {
    id: 'nurse',
    label: 'Hemşire',
    note: 'Servis deneyimi, sertifikalar ve vardiya uygunluğu',
    person: { name: 'Merve', surname: 'Çelik', email: 'merve.celik@ornek.com', phone: '0555 567 89 01' },
    tr: {
      title: 'Hemşire', location: 'İzmir, Türkiye',
      summary: 'Yoğun bakım ve dahiliye servislerinde 5 yıllık deneyime sahip bir hemşireyim. Hasta güvenliğine, doğru kayıt tutmaya ve ekip içi net iletişime önem veririm. Vardiyalı çalışmaya uygunum.',
      experience: [
        { role: 'Yoğun Bakım Hemşiresi', company: 'Özel Örnek Hastanesi', date: '2023 - Devam', desc: '- 12 yataklı genel yoğun bakımda hasta izlemi ve ilaç uygulamalarını yürüttü.\n- Göreve yeni başlayan 4 hemşireye rehberlik etti.' },
        { role: 'Servis Hemşiresi', company: 'Örnek Tıp Merkezi', date: '2021 - 2023', desc: 'Dahiliye servisinde hasta kabul, kan alma, tedavi takibi ve taburculuk bilgilendirmesi yaptı.' }
      ],
      education: [{ degree: 'Hemşirelik (Lisans)', school: 'Ege Üniversitesi', date: '2017 - 2021' }],
      certificates: [
        { name: 'Yoğun Bakım Hemşireliği Sertifikası', issuer: 'T.C. Sağlık Bakanlığı', date: '2023' },
        { name: 'Temel Yaşam Desteği Eğitimi', issuer: 'Özel Örnek Hastanesi', date: '2024' }
      ],
      skills: 'Hasta İzlemi\nDamar Yolu Açma\nVentilatör Takibi\nİlaç Uygulamaları\nHastane Bilgi Sistemleri',
      languages: 'İngilizce (Orta)',
      references: [{ name: 'Aylin Koç', role: 'Özel Örnek Hastanesi, Sorumlu Hemşire', contact: 'aylin.koc@ornek.com' }]
    },
    en: {
      title: 'Registered Nurse', location: 'Izmir, Türkiye',
      summary: 'Registered nurse with 5 years of experience in intensive care and internal medicine. Focused on patient safety, accurate records and clear communication within the team. Available for shift work.',
      experience: [
        { role: 'Intensive Care Nurse', company: 'Özel Örnek Hastanesi (private hospital)', date: '2023 - Present', desc: '- Monitors patients and administers medication in a 12-bed general intensive care unit.\n- Mentored 4 newly hired nurses.' },
        { role: 'Ward Nurse', company: 'Örnek Tıp Merkezi (medical centre)', date: '2021 - 2023', desc: 'Handled admissions, blood sampling and discharge information in internal medicine.' }
      ],
      education: [{ degree: 'BSc in Nursing', school: 'Ege University', date: '2017 - 2021' }],
      certificates: [
        { name: 'Intensive Care Nursing Certificate', issuer: 'Ministry of Health, Türkiye', date: '2023' },
        { name: 'Basic Life Support Training', issuer: 'Özel Örnek Hastanesi', date: '2024' }
      ],
      skills: 'Patient Monitoring\nIV Insertion\nVentilator Care\nMedication Administration\nHospital Information Systems',
      languages: 'Turkish (Native)\nEnglish (Intermediate)',
      references: [{ name: 'Aylin Koç', role: 'Charge Nurse, Özel Örnek Hastanesi', contact: 'aylin.koc@ornek.com' }]
    }
  },
  {
    id: 'waiter',
    label: 'Garson',
    note: 'Restoran ve otel servisi, hijyen belgesi, diller',
    person: { name: 'Emre', surname: 'Aksoy', email: 'emre.aksoy@ornek.com', phone: '0555 678 90 12' },
    tr: {
      title: 'Garson', location: 'Antalya, Türkiye',
      summary: 'Restoran ve otel servisinde 4 yıllık deneyimim var. Yoğun saatlerde sakin kalır, siparişleri eksiksiz ve güler yüzle ulaştırırım. Akşam ve hafta sonu vardiyalarında çalışabilirim.',
      experience: [
        { role: 'Garson', company: 'Örnek Restoran', date: '2024 - Devam', desc: '- 80 kişilik salonda aynı anda 6-8 masaya servis yaptı.\n- Sipariş ve hesap işlemlerini adisyon programıyla yürüttü.\n- Yeni başlayan 3 servis elemanına düzeni öğretti.' },
        { role: 'Servis Elemanı (Sezonluk)', company: 'Örnek Otel', date: '2022 - 2024', desc: 'Açık büfe düzeni, oda servisi ve düğün organizasyonlarında görev aldı.' }
      ],
      education: [{ degree: 'Yiyecek İçecek Hizmetleri', school: 'Mesleki ve Teknik Anadolu Lisesi', date: '2018 - 2022' }],
      certificates: [{ name: 'Hijyen Eğitimi Belgesi', issuer: 'Halk Eğitimi Merkezi', date: '2022' }],
      skills: 'Masa Servisi\nAdisyon ve POS Kullanımı\nKahve Hazırlama\nMenü Önerisi\nEkip Çalışması',
      languages: 'İngilizce (Orta)\nRusça (Başlangıç)',
      references: [{ name: 'Kemal Öztürk', role: 'Örnek Restoran, İşletme Müdürü', contact: 'kemal.ozturk@ornek.com' }]
    },
    en: {
      title: 'Waiter', location: 'Antalya, Türkiye',
      summary: 'Waiter with 4 years of experience in restaurants and hotels. Stays calm during busy hours and delivers orders accurately and with a smile. Available for evening and weekend shifts.',
      experience: [
        { role: 'Waiter', company: 'Örnek Restoran (restaurant)', date: '2024 - Present', desc: '- Serves 6 to 8 tables at a time in an 80-seat dining room.\n- Handles orders and bills with the restaurant\'s POS system.\n- Trained 3 new members of the service team.' },
        { role: 'Service Staff (Seasonal)', company: 'Örnek Otel (hotel)', date: '2022 - 2024', desc: 'Worked in buffet setup, room service and wedding events.' }
      ],
      education: [{ degree: 'Food and Beverage Services', school: 'Vocational and Technical High School', date: '2018 - 2022' }],
      certificates: [{ name: 'Food Hygiene Certificate', issuer: 'Public Education Centre', date: '2022' }],
      skills: 'Table Service\nPOS Systems\nCoffee Preparation\nMenu Recommendations\nTeamwork',
      languages: 'Turkish (Native)\nEnglish (Intermediate)\nRussian (Beginner)',
      references: [{ name: 'Kemal Öztürk', role: 'Operations Manager, Örnek Restoran', contact: 'kemal.ozturk@ornek.com' }]
    }
  },
  {
    id: 'accounting',
    label: 'Muhasebe uzmanı',
    note: 'Beyanname, mutabakat ve kullanılan programlar',
    person: { name: 'Fatma', surname: 'Güneş', email: 'fatma.gunes@ornek.com', phone: '0555 789 01 23', linkedin: 'linkedin.com/in/fatmagunes' },
    tr: {
      title: 'Muhasebe Uzmanı', location: 'İstanbul, Türkiye',
      summary: 'Ön muhasebe ve genel muhasebede 8 yıllık deneyime sahibim. Beyanname hazırlığı, banka mutabakatı ve ay sonu kapanışlarını zamanında yürütürüm. Logo Tiger ve Excel\'i ileri düzeyde kullanırım.',
      experience: [
        { role: 'Muhasebe Uzmanı', company: 'Örnek Yapı Malzemeleri A.Ş.', date: '2021 - Devam', desc: '- Ay sonu kapanış süresini 8 günden 5 güne indirdi.\n- KDV, muhtasar ve geçici vergi beyannamelerini hazırladı.\n- 200\'den fazla cari hesabın mutabakatını yürüttü.' },
        { role: 'Ön Muhasebe Elemanı', company: 'Örnek Lojistik Ltd.', date: '2018 - 2021', desc: 'Fatura, irsaliye ve kasa kayıtlarını tuttu, e-fatura geçişinde görev aldı.' }
      ],
      education: [{ degree: 'İktisat (Lisans)', school: 'Marmara Üniversitesi', date: '2014 - 2018' }],
      certificates: [{ name: 'Bilgisayarlı Muhasebe Sertifikası', issuer: 'Halk Eğitimi Merkezi', date: '2018' }],
      skills: 'Genel Muhasebe\nBanka ve Cari Mutabakat\nLogo Tiger\ne-Fatura ve e-Defter\nİleri Excel',
      languages: 'İngilizce (Orta)',
      references: [{ name: 'Serkan Polat', role: 'Örnek Yapı Malzemeleri A.Ş., Mali İşler Müdürü', contact: 'serkan.polat@ornek.com' }]
    },
    en: {
      title: 'Accounting Specialist', location: 'Istanbul, Türkiye',
      summary: 'Accounting specialist with 8 years of experience in bookkeeping and general accounting. Prepares tax returns, bank reconciliations and month-end closings on time. Advanced user of Logo Tiger and Excel.',
      experience: [
        { role: 'Accounting Specialist', company: 'Örnek Yapı Malzemeleri A.Ş. (building materials)', date: '2021 - Present', desc: '- Cut the month-end closing from 8 days to 5.\n- Prepares VAT, withholding and provisional tax returns.\n- Reconciles more than 200 customer and supplier accounts.' },
        { role: 'Bookkeeper', company: 'Örnek Lojistik Ltd. (logistics)', date: '2018 - 2021', desc: 'Kept invoice, delivery note and cash records and took part in the move to e-invoicing.' }
      ],
      education: [{ degree: 'BSc in Economics', school: 'Marmara University', date: '2014 - 2018' }],
      certificates: [{ name: 'Computerised Accounting Certificate', issuer: 'Public Education Centre', date: '2018' }],
      skills: 'General Accounting\nBank and Account Reconciliation\nLogo Tiger (ERP)\nE-invoicing and E-ledger\nAdvanced Excel',
      languages: 'Turkish (Native)\nEnglish (Intermediate)',
      references: [{ name: 'Serkan Polat', role: 'Finance Manager, Örnek Yapı Malzemeleri A.Ş.', contact: 'serkan.polat@ornek.com' }]
    }
  },
  {
    id: 'support',
    label: 'Müşteri temsilcisi',
    note: 'Çağrı merkezi ve canlı destek, ölçülebilir sonuçlar',
    person: { name: 'Deniz', surname: 'Yıldırım', email: 'deniz.yildirim@ornek.com', phone: '0555 890 12 34' },
    tr: {
      title: 'Müşteri Temsilcisi', location: 'Eskişehir, Türkiye',
      summary: 'Çağrı merkezi ve canlı destekte 3 yıllık deneyimim var. Sorunu ilk görüşmede çözmeye odaklanır, zor konuşmalarda sakin ve saygılı kalırım. Uzaktan ve vardiyalı çalışmaya uygunum.',
      experience: [
        { role: 'Müşteri Temsilcisi', company: 'Örnek İletişim Hizmetleri A.Ş.', date: '2024 - Devam', desc: '- Günde ortalama 70 çağrı ve canlı destek talebini yanıtladı.\n- Müşteri memnuniyetinde 5 üzerinden 4,7 ortalama tutturdu.\n- Sık gelen sorular için hazır yanıt kılavuzu yazdı.' },
        { role: 'Müşteri Hizmetleri Görevlisi', company: 'Örnek Ev Gereçleri', date: '2023 - 2024', desc: 'İade, değişim ve teslimat taleplerini takip etti, haftalık şikâyet raporunu hazırladı.' }
      ],
      education: [{ degree: 'Halkla İlişkiler ve Tanıtım (Ön Lisans)', school: 'Anadolu Üniversitesi', date: '2021 - 2023' }],
      certificates: [{ name: 'Diksiyon ve Etkili İletişim', issuer: 'Halk Eğitimi Merkezi', date: '2023' }],
      skills: 'Çağrı Yönetimi\nCRM Programları\nYazılı İletişim\nSorun Çözme\nOn Parmak Klavye',
      languages: 'İngilizce (İyi)',
      references: [{ name: 'Gizem Er', role: 'Örnek İletişim Hizmetleri A.Ş., Takım Lideri', contact: 'gizem.er@ornek.com' }]
    },
    en: {
      title: 'Customer Support Representative', location: 'Eskişehir, Türkiye',
      summary: 'Customer support representative with 3 years of experience in call centres and live chat. Aims to solve problems in the first conversation and stays calm and respectful in difficult ones. Available for remote and shift work.',
      experience: [
        { role: 'Customer Support Representative', company: 'Örnek İletişim Hizmetleri A.Ş. (call centre)', date: '2024 - Present', desc: '- Answers around 70 calls and live chat requests a day.\n- Keeps an average customer satisfaction score of 4.7 out of 5.\n- Wrote a guide of ready answers for common questions.' },
        { role: 'Customer Service Assistant', company: 'Örnek Ev Gereçleri (homeware store)', date: '2023 - 2024', desc: 'Followed up on returns, exchanges and deliveries and prepared the weekly complaints report.' }
      ],
      education: [{ degree: 'Associate Degree in Public Relations', school: 'Anadolu University', date: '2021 - 2023' }],
      certificates: [{ name: 'Diction and Effective Communication', issuer: 'Public Education Centre', date: '2023' }],
      skills: 'Call Handling\nCRM Software\nWritten Communication\nProblem Solving\nTouch Typing',
      languages: 'Turkish (Native)\nEnglish (Good)',
      references: [{ name: 'Gizem Er', role: 'Team Leader, Örnek İletişim Hizmetleri A.Ş.', contact: 'gizem.er@ornek.com' }]
    }
  },
  {
    id: 'software',
    label: 'Yazılım mühendisi',
    note: 'Teknik yetenekler, açık kaynak proje ve sertifika',
    person: { name: 'Ayşe', surname: 'Yılmaz', email: 'ayse.yilmaz@ornek.com', phone: '0555 123 45 67', linkedin: 'linkedin.com/in/ayseyilmaz' },
    tr: {
      title: 'Yazılım Mühendisi', location: 'İstanbul, Türkiye',
      summary: '7 yıllık web geliştirme deneyimine sahip bir yazılım mühendisiyim. Karmaşık problemleri sade çözümlere indirgemekten ve mentorluk yapmaktan keyif alırım.',
      experience: [
        { role: 'Kıdemli Yazılım Mühendisi', company: 'Örnek Teknoloji A.Ş.', date: '2022 - Devam', desc: '- Mikroservis mimarisine geçişi yönetti, dağıtım süresini %40 azalttı.\n- Üç kişilik ekibe mentorluk yaptı.' },
        { role: 'Yazılım Mühendisi', company: 'Örnek Yazılım Ltd.', date: '2019 - 2022', desc: 'Aylık 200 bin kişinin kullandığı müşteri panelinin ön yüzünü geliştirdi.' }
      ],
      education: [{ degree: 'Bilgisayar Mühendisliği (Lisans)', school: 'İstanbul Teknik Üniversitesi', date: '2015 - 2019' }],
      projects: [{ name: 'Açık Kaynak Görev Yöneticisi', date: '2023', link: 'github.com/ayseyilmaz/gorev-yoneticisi', desc: 'React ve Node.js ile geliştirilmiş görev takip aracı, 500+ yıldız.' }],
      certificates: [{ name: 'AWS Certified Developer', issuer: 'Amazon Web Services', date: '2023' }],
      skills: 'JavaScript\nReact\nNode.js\nProje Yönetimi',
      languages: 'İngilizce (İleri)\nAlmanca (Başlangıç)'
    },
    en: {
      title: 'Software Engineer', location: 'Istanbul, Türkiye',
      summary: 'Software engineer with 7 years of web development experience. Enjoys mentoring teammates and turning complex problems into simple solutions.',
      experience: [
        { role: 'Senior Software Engineer', company: 'Örnek Teknoloji A.Ş.', date: '2022 - Present', desc: '- Led the move to a microservice architecture and cut deployment time by 40%.\n- Mentors a team of three.' },
        { role: 'Software Engineer', company: 'Örnek Yazılım Ltd.', date: '2019 - 2022', desc: 'Built the front end of a customer dashboard used by 200,000 people a month.' }
      ],
      education: [{ degree: 'BSc in Computer Engineering', school: 'Istanbul Technical University', date: '2015 - 2019' }],
      projects: [{ name: 'Open Source Task Manager', date: '2023', link: 'github.com/ayseyilmaz/gorev-yoneticisi', desc: 'Team task tracker built with React and Node.js, 500+ stars.' }],
      certificates: [{ name: 'AWS Certified Developer', issuer: 'Amazon Web Services', date: '2023' }],
      skills: 'JavaScript\nReact\nNode.js\nProject Management',
      languages: 'Turkish (Native)\nEnglish (Advanced)\nGerman (Beginner)'
    }
  }
];
