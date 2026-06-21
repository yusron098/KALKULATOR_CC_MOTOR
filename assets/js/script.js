/* ============================================
   Kalkulator CC Motor Indonesia - Main Script
   Premium Logic & Animations
   ============================================ */

(function () {
  'use strict';

  // ============================================
  // DOM Elements
  // ============================================
  var boreInput = document.getElementById('bore');
  var strokeInput = document.getElementById('stroke');
  var silinderInput = document.getElementById('silinder');
  var satuanMm = document.getElementById('satuan-mm');
  var satuanCm = document.getElementById('satuan-cm');
  var btnHitung = document.getElementById('btn-hitung');
  var hasilPlaceholder = document.getElementById('hasil-placeholder');
  var hasilContent = document.getElementById('hasil-content');
  var hasilCc = document.getElementById('hasil-cc');
  var hasilKategori = document.getElementById('hasil-kategori');
  var hasilKarakter = document.getElementById('hasil-karakter');
  var loading = document.getElementById('loading');
  var detailContent = document.getElementById('detail-content');
  var detailLangkah = document.getElementById('detail-langkah');

  var boreAwal = document.getElementById('bore-awal');
  var strokeAwal = document.getElementById('stroke-awal');
  var silinderBoreup = document.getElementById('silinder-boreup');
  var boreBaru = document.getElementById('bore-baru');
  var strokeBaru = document.getElementById('stroke-baru');
  var btnBoreup = document.getElementById('btn-boreup');
  var boreupPlaceholder = document.getElementById('boreup-placeholder');
  var boreupContent = document.getElementById('boreup-content');
  var boreupAwalLabel = document.getElementById('boreup-awal-label');
  var boreupBaruLabel = document.getElementById('boreup-baru-label');
  var progressAwal = document.getElementById('progress-awal');
  var progressBaru = document.getElementById('progress-baru');
  var boreupSelisih = document.getElementById('boreup-selisih');
  var boreupPersen = document.getElementById('boreup-persen');
  var analisisBoreupText = document.getElementById('analisis-boreup-text');

  var riwayatList = document.getElementById('riwayat-list');
  var riwayatEmpty = document.getElementById('riwayat-empty');
  var btnHapusRiwayat = document.getElementById('btn-hapus-riwayat');
  var searchRiwayat = document.getElementById('search-riwayat');

  // ============================================
  // State
  // ============================================
  var satuan = 'mm';
  var currentCc = 0;
  var PI = 3.14;
  var riwayatData = [];

  // ============================================
  // Kategori & Karakter Motor
  // ============================================
  function getKategori(cc) {
    if (cc <= 0) return { kategori: '-', karakter: '-', badge: '' };
    if (cc < 110) return { kategori: 'Motor Irit Mini', karakter: 'Sangat irit bahan bakar, cocok untuk mobilitas harian jarak dekat.', badge: 'badge-irit' };
    if (cc < 150) return { kategori: 'Motor Harian Hemat', karakter: 'Irit bahan bakar dan cocok untuk penggunaan sehari-hari.', badge: 'badge-irit' };
    if (cc < 200) return { kategori: 'Motor Sport Entry', karakter: 'Performa cukup bertenaga untuk harian dan touring ringan.', badge: 'badge-sport' };
    if (cc < 400) return { kategori: 'Motor Sport Menengah', karakter: 'Tenaga besar, cocok untuk touring dan pengendara berpengalaman.', badge: 'badge-sport' };
    if (cc < 750) return { kategori: 'Motor Premium', karakter: 'Performa tinggi, nyaman untuk perjalanan jauh antar kota.', badge: 'badge-premium' };
    if (cc < 1000) return { kategori: 'Motor Sport Berat', karakter: 'Tenaga sangat besar, digunakan untuk touring jarak jauh.', badge: 'badge-premium' };
    return { kategori: 'Motor Gede (Moge)', karakter: 'Performa maksimal dengan tenaga sangat besar. Membutuhkan pengalaman berkendara tinggi.', badge: 'badge-moge' };
  }

  // ============================================
  // Hitung CC
  // ============================================
  function hitungCC(bore, stroke, silinder, satuanSekarang) {
    var boreCm = bore;
    var strokeCm = stroke;
    if (satuanSekarang === 'mm') {
      boreCm = bore / 10;
      strokeCm = stroke / 10;
    }
    var radius = boreCm / 2;
    var volumeSilinder = PI * (radius * radius) * strokeCm;
    var totalCC = volumeSilinder * silinder;
    return { totalCC: totalCC, boreCm: boreCm, strokeCm: strokeCm, radius: radius };
  }

  // ============================================
  // Counter Animation (Eased)
  // ============================================
  function animateCounter(element, target, suffix, duration) {
    duration = duration || 800;
    var startTime = null;
    var startVal = 0;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var ease = 1 - Math.pow(1 - progress, 3);
      var current = startVal + (target - startVal) * ease;
      element.textContent = current.toFixed(2);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        element.textContent = target.toFixed(2);
      }
    }
    requestAnimationFrame(step);
  }

  // ============================================
  // Tampilkan Detail Perhitungan
  // ============================================
  function tampilkanDetail(bore, stroke, silinder, satuanSekarang, hasil, boreCm, strokeCm, radius) {
    var luasLingkaran = PI * radius * radius;
    var volume1Silinder = luasLingkaran * strokeCm;

    var steps = [
      { label: 'Konversi Satuan', desc: bore + ' ' + satuanSekarang + ' &rarr; ' + boreCm.toFixed(2) + ' cm &nbsp;|&nbsp; ' + stroke + ' ' + satuanSekarang + ' &rarr; ' + strokeCm.toFixed(2) + ' cm' },
      { label: 'Hitung Radius', desc: 'Radius = Diameter &divide; 2 = ' + boreCm.toFixed(2) + ' &divide; 2 = ' + radius.toFixed(2) + ' cm' },
      { label: 'Luas Lingkaran', desc: 'Luas = &pi; &times; r&sup2; = 3.14 &times; (' + radius.toFixed(2) + ')&sup2; = ' + luasLingkaran.toFixed(4) + ' cm&sup2;' },
      { label: 'Volume 1 Silinder', desc: 'Volume = Luas &times; Stroke = ' + luasLingkaran.toFixed(4) + ' &times; ' + strokeCm.toFixed(2) + ' = ' + volume1Silinder.toFixed(4) + ' cm&sup3;' },
      { label: 'Total Kapasitas Mesin', desc: 'CC = Volume &times; Silinder = ' + volume1Silinder.toFixed(4) + ' &times; ' + silinder + ' = ' + hasil.toFixed(2) + ' CC', highlight: true },
    ];

    detailLangkah.innerHTML = '';
    steps.forEach(function (step, index) {
      var div = document.createElement('div');
      div.className = 'step-card p-5 rounded-2xl bg-white/[0.03] border ' + (step.highlight ? 'border-blue-500/20 bg-blue-500/5' : 'border-white/5');
      div.innerHTML =
        '<div class="flex items-start gap-4">' +
        '  <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center text-sm font-bold text-blue-400 flex-shrink-0">' + (index + 1) + '</div>' +
        '  <div class="min-w-0">' +
        '    <p class="text-sm font-medium text-white">' + step.label + '</p>' +
        '    <p class="text-sm text-gray-400 mt-1.5 leading-relaxed break-words">' + step.desc + '</p>' +
        '  </div>' +
        '</div>';
      detailLangkah.appendChild(div);
    });

    detailContent.classList.remove('hidden');
    setTimeout(function () {
      document.getElementById('detail-perhitungan').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  }

  // ============================================
  // Handle Hitung
  // ============================================
  function handleHitung() {
    var bore = parseFloat(boreInput.value);
    var stroke = parseFloat(strokeInput.value);
    var silinder = parseInt(silinderInput.value) || 1;

    if (!bore || bore <= 0 || !stroke || stroke <= 0) {
      shakeElement(btnHitung);
      return;
    }

    hasilPlaceholder.classList.add('hidden');
    hasilContent.classList.add('hidden');
    loading.classList.remove('hidden');

    setTimeout(function () {
      var result = hitungCC(bore, stroke, silinder, satuan);
      currentCc = result.totalCC;

      loading.classList.add('hidden');
      hasilContent.classList.remove('hidden');

      animateCounter(hasilCc, currentCc, '', 900);
      var cat = getKategori(currentCc);
      hasilKategori.innerHTML = cat.kategori;
      hasilKarakter.textContent = cat.karakter;

      tampilkanDetail(bore, stroke, silinder, satuan, currentCc, result.boreCm, result.strokeCm, result.radius);

      simpanRiwayat(bore, stroke, silinder, satuan, currentCc);
      tampilkanRiwayat();
    }, 700);
  }

  // ============================================
  // Shake Error Animation
  // ============================================
  function shakeElement(el) {
    el.style.animation = 'none';
    void el.offsetHeight;
    el.style.animation = 'shake 0.4s ease-in-out';
    setTimeout(function () {
      el.style.animation = '';
    }, 500);
  }

  var shakeStyle = document.createElement('style');
  shakeStyle.textContent = '@keyframes shake { 0%, 100% { transform: translateX(0); } 25% { transform: translateX(-6px); } 50% { transform: translateX(6px); } 75% { transform: translateX(-3px); } }';
  document.head.appendChild(shakeStyle);

  // ============================================
  // Satuan Toggle
  // ============================================
  function setSatuan(s) {
    satuan = s;
    if (s === 'mm') {
      satuanMm.className = 'px-4 py-3.5 rounded-xl border text-sm font-semibold transition-all duration-300 bg-blue-500/20 border-blue-500/50 text-blue-400';
      satuanCm.className = 'px-4 py-3.5 rounded-xl border text-sm font-semibold transition-all duration-300 bg-white/[0.04] border-white/10 text-gray-400 hover:bg-white/[0.08]';
    } else {
      satuanCm.className = 'px-4 py-3.5 rounded-xl border text-sm font-semibold transition-all duration-300 bg-blue-500/20 border-blue-500/50 text-blue-400';
      satuanMm.className = 'px-4 py-3.5 rounded-xl border text-sm font-semibold transition-all duration-300 bg-white/[0.04] border-white/10 text-gray-400 hover:bg-white/[0.08]';
    }
  }

  satuanMm.addEventListener('click', function () { setSatuan('mm'); });
  satuanCm.addEventListener('click', function () { setSatuan('cm'); });
  btnHitung.addEventListener('click', handleHitung);

  boreInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') strokeInput.focus();
  });
  strokeInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') handleHitung();
  });

  // ============================================
  // Bore Up Simulation
  // ============================================
  function handleBoreUp() {
    var bAwal = parseFloat(boreAwal.value);
    var sAwal = parseFloat(strokeAwal.value);
    var sil = parseInt(silinderBoreup.value) || 1;
    var bBaru = parseFloat(boreBaru.value);
    var sBaru = parseFloat(strokeBaru.value);

    if (!bAwal || bAwal <= 0 || !sAwal || sAwal <= 0 || !bBaru || bBaru <= 0) {
      shakeElement(btnBoreup);
      return;
    }

    var resultAwal = hitungCC(bAwal, sAwal, sil, 'mm');
    var resultBaru = hitungCC(bBaru, sBaru, sil, 'mm');
    var selisih = resultBaru.totalCC - resultAwal.totalCC;
    var persen = (selisih / resultAwal.totalCC) * 100;

    boreupPlaceholder.classList.add('hidden');
    boreupContent.classList.remove('hidden');

    boreupAwalLabel.textContent = resultAwal.totalCC.toFixed(2) + ' CC';
    boreupBaruLabel.textContent = resultBaru.totalCC.toFixed(2) + ' CC';

    // Progress bar
    var maxCc = Math.max(resultAwal.totalCC, resultBaru.totalCC);
    var pAwal = (resultAwal.totalCC / maxCc) * 100;
    var pBaru = (resultBaru.totalCC / maxCc) * 100;
    setTimeout(function () {
      progressAwal.style.width = pAwal + '%';
      progressBaru.style.width = pBaru + '%';
    }, 100);

    boreupSelisih.innerHTML = (selisih >= 0 ? '+' : '') + selisih.toFixed(2) + ' <span class="text-sm font-normal text-gray-400">CC</span>';
    boreupPersen.innerHTML = (persen >= 0 ? '+' : '') + persen.toFixed(2) + ' <span class="text-sm font-normal text-gray-400">%</span>';

    // Analisis
    var analisis = '';
    if (persen < 5) {
      analisis = 'Perubahan kapasitas mesin tergolong kecil. Hampir tidak terasa perbedaannya.';
    } else if (persen < 15) {
      analisis = 'Terjadi peningkatan performa yang cukup terasa. Cocok untuk harian.';
    } else if (persen < 30) {
      analisis = 'Peningkatan signifikan! Tenaga mesin bertambah besar. Siap untuk performa tinggi.';
    } else if (persen < 50) {
      analisis = 'Peningkatan besar! Perhatikan sistem pendinginan dan kelistrikan. Disarankan konsultasi dengan mekanik.';
    } else {
      analisis = 'Perubahan sangat ekstrem! Pastikan komponen pendukung sudah sesuai. Sangat disarankan konsultasi dengan mekanik profesional.';
    }
    analisisBoreupText.textContent = analisis;
  }

  btnBoreup.addEventListener('click', handleBoreUp);

  // Enter key support for Bore Up
  var boreupInputs = [boreAwal, strokeAwal, silinderBoreup, boreBaru, strokeBaru];
  for (var i = 0; i < boreupInputs.length; i++) {
    (function (idx) {
      boreupInputs[idx].addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          if (idx < boreupInputs.length - 1) {
            boreupInputs[idx + 1].focus();
          } else {
            handleBoreUp();
          }
        }
      });
    })(i);
  }

  // ============================================
  // Riwayat - Local Storage
  // ============================================
  function getRiwayat() {
    try {
      return JSON.parse(localStorage.getItem('riwayatCC')) || [];
    } catch (_) {
      return [];
    }
  }

  function simpanRiwayat(bore, stroke, silinder, sat, hasil) {
    var riwayat = getRiwayat();
    riwayat.unshift({
      id: Date.now(),
      tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      bore: bore,
      stroke: stroke,
      silinder: silinder,
      satuan: sat,
      hasil: parseFloat(hasil.toFixed(2)),
    });
    if (riwayat.length > 50) riwayat = riwayat.slice(0, 50);
    localStorage.setItem('riwayatCC', JSON.stringify(riwayat));
  }

  function renderRiwayat(items) {
    if (items.length === 0) {
      riwayatList.innerHTML = '';
      riwayatEmpty.style.display = 'block';
      return;
    }
    riwayatEmpty.style.display = 'none';
    riwayatList.innerHTML = '';
    items.forEach(function (item) {
      var div = document.createElement('div');
      div.className = 'history-item glass-card rounded-2xl p-3.5 sm:p-5';
      div.innerHTML =
        '<div class="flex items-center justify-between gap-4">' +
        '  <div class="flex-1 min-w-0">' +
        '    <div class="flex items-center gap-1.5 text-xs text-gray-500 mb-2">' +
        '      <svg class="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>' +
        '      <span>' + item.tanggal + '</span>' +
        '    </div>' +
    '  <div class="flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-1 text-xs sm:text-sm">' +
    '      <span class="text-gray-300">Bore: <span class="text-white font-medium">' + item.bore + ' ' + item.satuan + '</span></span>' +
    '      <span class="text-gray-600 separator">|</span>' +
    '      <span class="text-gray-300">Stroke: <span class="text-white font-medium">' + item.stroke + ' ' + item.satuan + '</span></span>' +
    '      <span class="text-gray-600 separator">|</span>' +
    '      <span class="text-gray-300">' + item.silinder + ' Silinder</span>' +
    '    </div>' +
        '  </div>' +
        '  <div class="text-right flex-shrink-0">' +
    '  <div class="text-lg sm:text-xl font-bold text-blue-400 font-[\'JetBrains_Mono\',monospace] riwayat-cc-value">' + item.hasil + ' <span class="text-sm font-normal text-gray-400">CC</span></div>' +
    '    <button class="riwayat-recalc-btn text-xs text-gray-500 hover:text-blue-400 transition-colors mt-1.5" data-id="' + item.id + '">Hitung Ulang</button>' +
        '  </div>' +
        '</div>';
      riwayatList.appendChild(div);
    });

    document.querySelectorAll('[data-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = parseInt(this.getAttribute('data-id'));
        var items = getRiwayat();
        var item = items.find(function (r) { return r.id === id; });
        if (item) {
          boreInput.value = item.bore;
          strokeInput.value = item.stroke;
          silinderInput.value = item.silinder;
          setSatuan(item.satuan);
          document.getElementById('kalkulator').scrollIntoView({ behavior: 'smooth' });
          setTimeout(function () { handleHitung(); }, 500);
        }
      });
    });
  }

  function tampilkanRiwayat() {
    riwayatData = getRiwayat();
    renderRiwayat(riwayatData);
  }

  function filterRiwayat(query) {
    if (!query.trim()) {
      renderRiwayat(riwayatData);
      return;
    }
    var q = query.toLowerCase();
    var filtered = riwayatData.filter(function (item) {
      return String(item.bore).indexOf(q) !== -1 ||
             String(item.stroke).indexOf(q) !== -1 ||
             String(item.hasil).indexOf(q) !== -1 ||
             item.satuan.indexOf(q) !== -1 ||
             String(item.silinder).indexOf(q) !== -1;
    });
    renderRiwayat(filtered);
  }

  btnHapusRiwayat.addEventListener('click', function () {
    if (riwayatData.length === 0) return;
    localStorage.removeItem('riwayatCC');
    riwayatData = [];
    tampilkanRiwayat();
  });

  searchRiwayat.addEventListener('input', function () {
    filterRiwayat(this.value);
  });

  // ============================================
  // Scroll Animations (Intersection Observer)
  // ============================================
  function initScrollAnimations() {
    var els = document.querySelectorAll('.fade-in, .fade-in-up, .slide-up');
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach(function (el) {
      el.style.animationPlayState = 'paused';
      observer.observe(el);
    });
  }

  // ============================================
  // Smooth anchor scroll
  // ============================================
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href === '#') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ============================================
  // Init
  // ============================================
  document.addEventListener('DOMContentLoaded', function () {
    setSatuan('mm');
    if (silinderInput.value === '') silinderInput.value = '1';
    if (silinderBoreup.value === '') silinderBoreup.value = '1';
    tampilkanRiwayat();
    initScrollAnimations();
  });

})();