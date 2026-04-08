/* ================================================
   KINGMI PAPUA - SINODE WEBSITE
   app.js — Navigation, Interactions, Animations
================================================ */

/* ===== PAGE ROUTING ===== */
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target
  const target = document.getElementById('page-' + pageId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Close mobile menu
  const menu = document.getElementById('navMenu');
  if (menu.classList.contains('show')) {
    const toggler = document.querySelector('.navbar-toggler');
    toggler.click();
  }
  // Run page-specific inits
  if (pageId === 'beranda') initCounters();
}

/* ===== NAVBAR SCROLL ===== */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

/* ===== COUNTER ANIMATION ===== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-count'));
    let current = 0;
    const increment = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target.toLocaleString('id-ID');
        clearInterval(timer);
      } else {
        counter.textContent = current.toLocaleString('id-ID');
      }
    }, 25);
  });
}

/* ===== DEPARTMENT DETAIL ===== */
const deptData = {
  penginjilan: {
    title: 'Departemen Penginjilan',
    icon: 'fas fa-cross',
    desc: 'Departemen Penginjilan adalah ujung tombak pelayanan misi KINGMI Papua. Kami mengutus dan mendukung tim penginjilan ke seluruh pelosok Papua, termasuk daerah-daerah terpencil yang hanya bisa dijangkau melalui jalur udara.',
    programs: ['Misi Pedalaman Papua', 'Penginjilan Lintas Budaya', 'Pelatihan Evangelis Lokal', 'Penginjilan Kota', 'Bantuan Pos Pekabaran Injil (PI)'],
    stats: [{ n: '120+', l: 'Tim Misi Aktif' }, { n: '45', l: 'Pos PI Berdiri' }, { n: '3.200', l: 'Jiwa Dijangkau/Tahun' }]
  },
  keuangan: {
    title: 'Departemen Keuangan',
    icon: 'fas fa-coins',
    desc: 'Departemen Keuangan bertanggung jawab atas pengelolaan, pengawasan, dan pelaporan keuangan Sinode KINGMI Papua secara transparan dan akuntabel sesuai prinsip-prinsip alkitabiah dan peraturan yang berlaku.',
    programs: ['Audit Keuangan Tahunan', 'Pengelolaan Dana Sinode', 'Laporan Keuangan Publik', 'Pembinaan Bendahara Jemaat', 'Sistem Keuangan Digital'],
    stats: [{ n: '100%', l: 'Transparansi' }, { n: 'Tahunan', l: 'Audit Eksternal' }, { n: '247', l: 'Jemaat Dilayani' }]
  },
  litbang: {
    title: 'Departemen Litbang',
    icon: 'fas fa-book-open',
    desc: 'Departemen Penelitian dan Pengembangan (Litbang) bertugas melakukan kajian teologis, penelitian sosial keagamaan, dan pengembangan program-program pelayanan sinode agar relevan dengan kebutuhan jemaat.',
    programs: ['Penelitian Teologi Kontekstual', 'Pengembangan Kurikulum Pendidikan Agama', 'Kajian Sosial Kemasyarakatan', 'Penerbitan Buletin & Jurnal', 'Seminar & Lokakarya'],
    stats: [{ n: '12', l: 'Jurnal Diterbitkan' }, { n: '5', l: 'Seminar/Tahun' }, { n: '3', l: 'Tim Peneliti' }]
  },
  perkarya: {
    title: 'Departemen Perkarya',
    icon: 'fas fa-hands-helping',
    desc: 'Departemen Perkarya mengelola penempatan, pembinaan, dan kesejahteraan tenaga pelayan (hamba Tuhan) di seluruh jemaat dan pos pelayanan di bawah naungan Sinode KINGMI Papua.',
    programs: ['Rekrutmen Hamba Tuhan', 'Penempatan Pendeta & Evangelis', 'Peningkatan Kesejahteraan Pelayan', 'Pembinaan Rohani Pelayan', 'Sertifikasi & Pentahbisan'],
    stats: [{ n: '180+', l: 'Hamba Tuhan Aktif' }, { n: '35', l: 'Ditahbiskan/Tahun' }, { n: '12', l: 'Wilayah Pelayanan' }]
  },
  perempuan: {
    title: 'Departemen Pelayanan Perempuan',
    icon: 'fas fa-female',
    desc: 'Departemen Pelayanan Perempuan memberdayakan dan menguatkan peran perempuan dalam gereja dan masyarakat Papua, melalui berbagai program rohani, sosial, dan pemberdayaan ekonomi.',
    programs: ['KKR Perempuan Papua', 'Pelatihan Keterampilan Usaha', 'Pendampingan Ibu Rumah Tangga', 'Program Literasi Perempuan', 'Persekutuan Perempuan Sinode'],
    stats: [{ n: '2.800+', l: 'Anggota Aktif' }, { n: '12', l: 'Cabang Wilayah' }, { n: '1960', l: 'Tahun Berdiri' }]
  },
  pemuda: {
    title: 'Departemen Pemuda',
    icon: 'fas fa-users',
    desc: 'Departemen Pemuda membina dan menggembleng generasi muda KINGMI Papua untuk menjadi pemimpin-pemimpin masa depan yang berkarakter Kristus, tangguh, dan berdampak bagi bangsa Papua.',
    programs: ['Retreat Rohani Pemuda', 'Pelatihan Kepemimpinan', 'Olahraga & Seni Kristen', 'Pengabdian Masyarakat', 'Festival Pemuda KINGMI'],
    stats: [{ n: '3.500+', l: 'Pemuda Terdaftar' }, { n: '20+', l: 'Kegiatan/Tahun' }, { n: '1967', l: 'Tahun AMKI Berdiri' }]
  },
  anak: {
    title: 'Departemen Anak & Remaja',
    icon: 'fas fa-child',
    desc: 'Departemen Anak & Remaja mendidik generasi penerus gereja sejak usia dini dalam iman, karakter, dan pengetahuan alkitabiah, agar mereka bertumbuh menjadi generasi yang takut akan Tuhan.',
    programs: ['Sekolah Minggu', 'Kemah Anak Papua', 'Olimpiade Alkitab', 'Pembinaan Guru Sekolah Minggu', 'Festival Natalan Anak'],
    stats: [{ n: '4.200+', l: 'Anak & Remaja' }, { n: '247', l: 'Sekolah Minggu' }, { n: '65+', l: 'Guru Terlatih' }]
  },
  profesional: {
    title: 'Departemen Kaum Profesional',
    icon: 'fas fa-briefcase',
    desc: 'Departemen Kaum Profesional menjadi jembatan antara iman dan profesionalisme, menghimpun dan memberdayakan kaum profesional Kristen Papua untuk berkontribusi bagi kemajuan gereja dan pembangunan Papua.',
    programs: ['Forum Profesional Kristen Papua', 'Mentoring & Networking', 'Seminar Karir & Bisnis Kristen', 'Beasiswa Pendidikan Tinggi', 'Advokasi & Sosial'],
    stats: [{ n: '450+', l: 'Anggota Terdaftar' }, { n: '8', l: 'Bidang Profesi' }, { n: '2010', l: 'Tahun Berdiri' }]
  }
};

function showDept(deptId) {
  const data = deptData[deptId];
  if (!data) return;

  document.getElementById('deptDetailTitle').textContent = data.title;
  document.getElementById('deptBreadcrumb').textContent = data.title;

  const statsHtml = data.stats.map(s => `
    <div class="col-4">
      <div class="text-center">
        <div class="stat-number-sm">${s.n}</div>
        <div class="stat-label-sm">${s.l}</div>
      </div>
    </div>
  `).join('');

  const programsHtml = data.programs.map(p => `
    <li class="program-list-item"><i class="fas fa-check-circle text-gold me-2"></i>${p}</li>
  `).join('');

  document.getElementById('deptDetailContent').innerHTML = `
    <div class="container-xl">
      <div class="row g-5 align-items-start">
        <div class="col-lg-4">
          <div class="dept-detail-icon-card text-center">
            <div class="dept-detail-icon"><i class="${data.icon}"></i></div>
            <h3 class="dept-detail-title">${data.title}</h3>
            <div class="row g-0 mt-4">
              ${statsHtml}
            </div>
          </div>
          <img src="https://placehold.co/400x300" class="rounded-ornament w-100 mt-4" alt="${data.title}"/>
        </div>
        <div class="col-lg-8">
          <p class="section-overtitle">TENTANG DEPARTEMEN</p>
          <h2 class="section-title">${data.title}</h2>
          <div class="title-ornament mb-4"><span></span><i class="fas fa-cross text-gold"></i><span></span></div>
          <p class="content-text">${data.desc}</p>
          <h4 class="text-gold mt-4 mb-3"><i class="fas fa-list-check me-2"></i>Program Unggulan</h4>
          <ul class="program-list-styled">${programsHtml}</ul>
          <div class="mt-4">
            <button class="btn btn-outline-gold me-3" onclick="showPage('departemen')">
              <i class="fas fa-arrow-left me-2"></i>Kembali ke Departemen
            </button>
            <button class="btn btn-gold" onclick="showPage('kontak')">
              <i class="fas fa-envelope me-2"></i>Hubungi Kami
            </button>
          </div>
        </div>
      </div>
    </div>
    <style>
      .dept-detail-icon-card{background:var(--card-bg);border:1px solid var(--card-border);border-radius:12px;padding:2rem}
      .dept-detail-icon{width:80px;height:80px;background:linear-gradient(135deg,var(--red-dark),var(--blue-dark));border:2px solid var(--gold);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:2rem;color:var(--gold);margin:0 auto 1rem}
      .dept-detail-title{font-family:'Cinzel',serif;color:var(--white);font-size:0.95rem}
      .stat-number-sm{font-family:'Cinzel Decorative',serif;font-size:1.4rem;color:var(--gold);font-weight:700}
      .stat-label-sm{font-family:'Cinzel',serif;font-size:0.65rem;color:var(--text-muted);letter-spacing:1px}
      .program-list-styled{list-style:none;padding:0}
      .program-list-item{padding:0.6rem 0;border-bottom:1px solid rgba(255,255,255,0.05);color:var(--white-soft);font-size:0.95rem}
      .program-list-item:last-child{border-bottom:none}
    </style>
  `;

  showPage('dept-detail');
}

/* ===== MEDIA TABS ===== */
function switchTab(tabId, el) {
  // Hide all panels
  document.querySelectorAll('.tab-content-panel').forEach(p => p.classList.remove('active'));
  // Remove active from all tab links
  document.querySelectorAll('.nav-tab-link').forEach(t => t.classList.remove('active'));
  // Show target panel
  const panel = document.getElementById(tabId);
  if (panel) panel.classList.add('active');
  // Mark tab as active
  if (el) el.classList.add('active');
  return false;
}

/* ===== CHURCH SEARCH / FILTER ===== */
document.addEventListener('input', function (e) {
  if (e.target.id === 'churchSearch') filterChurches();
});

function filterChurches() {
  const search = (document.getElementById('churchSearch')?.value || '').toLowerCase();
  const wilayah = (document.getElementById('wilayahFilter')?.value || '').toLowerCase();
  const items = document.querySelectorAll('.church-item');

  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    const itemWilayah = (item.getAttribute('data-wilayah') || '').toLowerCase();
    const matchSearch = !search || text.includes(search);
    const matchWilayah = !wilayah || itemWilayah === wilayah;
    item.style.display = (matchSearch && matchWilayah) ? '' : 'none';
  });
}

/* ===== COPY TO CLIPBOARD ===== */
function copyText(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showToast('Nomor rekening disalin! ✓');
    });
  } else {
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
    showToast('Nomor rekening disalin! ✓');
  }
}

/* ===== ADD TO CALENDAR ===== */
function addToCalendar(title, dateStr) {
  const date = new Date(dateStr);
  const endDate = new Date(date);
  endDate.setDate(endDate.getDate() + 1);

  const fmt = (d) => d.toISOString().replace(/-|:|\.\d{3}/g, '').slice(0, 15) + 'Z';

  const url = `https://calendar.google.com/calendar/render?action=TEMPLATE` +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${fmt(date)}/${fmt(endDate)}` +
    `&details=${encodeURIComponent('Agenda Sinode KINGMI Papua')}` +
    `&location=${encodeURIComponent('Jayapura, Papua')}`;

  window.open(url, '_blank');
  showToast('Membuka Google Calendar...');
}

/* ===== TOAST NOTIFICATION ===== */
function showToast(message) {
  const toast = document.getElementById('toast-notif');
  const msg = document.getElementById('toast-msg');
  if (!toast || !msg) return;
  msg.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ===== HERO PARTICLES ===== */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    p.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      background: rgba(201,162,39,${Math.random() * 0.5 + 0.1});
      border-radius: 50%;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      animation: particleFloat ${Math.random() * 6 + 4}s ease-in-out infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    container.appendChild(p);
  }
}

// Add particle animation keyframes
const particleStyle = document.createElement('style');
particleStyle.textContent = `
  @keyframes particleFloat {
    0%, 100% { transform: translateY(0) translateX(0) scale(1); opacity: 0.6; }
    33% { transform: translateY(-20px) translateX(10px) scale(1.1); opacity: 1; }
    66% { transform: translateY(-10px) translateX(-8px) scale(0.9); opacity: 0.4; }
  }
`;
document.head.appendChild(particleStyle);

/* ===== DROPDOWN CLOSE ON ITEM CLICK ===== */
document.addEventListener('click', function (e) {
  const item = e.target.closest('.dropdown-item');
  if (item) {
    const menu = item.closest('.dropdown-menu');
    if (menu) {
      // Use Bootstrap to close dropdown
      const toggle = menu.previousElementSibling;
      if (toggle) {
        const bsDropdown = bootstrap.Dropdown.getInstance(toggle);
        if (bsDropdown) bsDropdown.hide();
      }
    }
  }
});

/* ===== INIT ===== */
window.addEventListener('DOMContentLoaded', () => {
  createParticles();
  initCounters();
  showPage('beranda');
});
