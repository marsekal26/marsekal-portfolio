/* Asisten Virtual Marsekal ID — bot FAQ rule-based, tanpa backend/API.
   Jawaban diambil dari isi website (kalkulator harga, FAQ, footer).
   Semua teks dirender dengan textContent; ikon SVG adalah konstanta tepercaya. */
(function () {
    'use strict';
    if (window.__midBotLoaded) return;
    window.__midBotLoaded = true;

    var WA_LINK = 'https://wa.me/628815437424?text=' +
        encodeURIComponent('Halo Marsekal ID, saya ingin konsultasi mengenai layanan digital/IT.');
    var onHome = /(^|\/)index\.html$/.test(location.pathname) || location.pathname === '/' ||
        location.pathname === '';
    var PORTFOLIO_LINK = onHome ? '#portofolio' : '/#portofolio';
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var ICONS = {
        chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm3.75 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm3.75 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0ZM21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z"/></svg>',
        close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>',
        send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.27 3.13a59.77 59.77 0 0 1 18.45 8.87 59.77 59.77 0 0 1-18.45 8.87L6 12Zm0 0h7.5"/></svg>',
        wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>'
    };

    function el(tag, cls, text) {
        var node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text != null) node.textContent = text;
        return node;
    }
    function icon(name) {
        var span = el('span');
        span.innerHTML = ICONS[name]; // konstanta tepercaya, tanpa data pengguna
        return span.firstChild;
    }

    /* ---------- Basis pengetahuan FAQ (sesuai isi website) ---------- */
    var WA_ACTION = { label: 'Chat WhatsApp', href: WA_LINK, wa: true };
    var FAQ = [
    { chip: 'Paket Ekspor', q: ['paket ekspor','pt perorangan','katalog pdf','logo ekspor','website ekspor'], a: 'Paket Ekspor: PT Perorangan Rp650.000, Website Ekspor Rp850.000, Katalog PDF Rp300.000, Logo Rp300.000, Lengkap Rp1.990.000. Rincian: layanan/paket-ekspor.html. Tanpa janji buyer/persetujuan instansi.' },
        {
            id: 'layanan', chip: 'Layanan apa saja?',
            keys: ['layanan', 'jasa', 'service', 'bisa apa', 'menawarkan', 'apa saja', 'fitur'],
            answer: 'Marsekal ID melayani 5 layanan terpadu:\n' +
                '1. Web Development — landing page & website company profile\n' +
                '2. Programmer Custom — software & API sesuai kebutuhan\n' +
                '3. IT Support — perawatan & bantuan teknis\n' +
                '4. Google Maps SEO — profil bisnis mudah ditemukan di Maps\n' +
                '5. AI Agent Automation — chatbot WhatsApp otomatis 24 jam\n\n' +
                'Mau tanya harga atau cara order? Ketuk tombol di bawah, atau tulis pertanyaan Anda.'
        },
        {
            id: 'harga', chip: 'Berapa harganya?',
            keys: ['harga', 'harganya', 'biaya', 'tarif', 'budget', 'berapa harga', 'berapa biaya', 'paket harga'],
            answer: 'Harga layanan utama kami:\n' +
                '• Landing Page Sales — Rp 500.000\n' +
                '• Website Company Profile — Rp 1.200.000\n' +
                '• Custom Software & API — Rp 2.500.000\n' +
                '• Google Maps & Local SEO — Rp 250.000\n' +
                '• AI Agent Chatbot 24/7 — Rp 350.000\n\n' +
                'Tambahan opsional: integrasi form booking & WhatsApp auto message +Rp 300.000, ' +
                'optimasi SEO schema markup +Rp 400.000, garansi maintenance 3 bulan +Rp 500.000. ' +
                'Ada kalkulator estimasi di halaman utama untuk menghitung kebutuhan Anda.',
            action: WA_ACTION
        },
        {
            id: 'order', chip: 'Cara order',
            keys: ['order', 'pesan', 'cara', 'mulai', 'konsultasi', 'daftar', 'booking', 'hubungi', 'kontak'],
            answer: 'Cara ordernya sederhana:\n' +
                '1. Chat WhatsApp untuk konsultasi gratis — ceritakan kebutuhan bisnis Anda.\n' +
                '2. Kami bahas solusi & estimasi biayanya.\n' +
                '3. DP 50% di awal pengerjaan.\n' +
                '4. Pelunasan 50% setelah selesai diuji dan siap diluncurkan.\n\n' +
                'Bisa juga lewat platform escrow resmi seperti Fastwork bila Anda lebih nyaman.',
            action: WA_ACTION
        },
        {
            id: 'lama', chip: 'Lama pengerjaan?',
            keys: ['lama', 'berapa lama', 'berapa hari', 'durasi', 'deadline', 'pengerjaan', 'pengerjaannya', 'kapan selesai'],
            answer: 'Estimasi lama pengerjaan:\n' +
                '• Landing page — 2–3 hari kerja\n' +
                '• Google Maps & Local SEO — 3 hari kerja\n' +
                '• Website company profile — 5 hari kerja\n' +
                '• AI Agent Chatbot — 3 hari kerja\n' +
                '• Custom software — 5–10 hari kerja, tergantung kompleksitas fitur'
        },
        {
            id: 'portofolio', chip: 'Lihat portofolio',
            keys: ['portofolio', 'contoh', 'hasil', 'karya', 'project', 'proyek', 'testimoni'],
            answer: 'Contoh pekerjaan kami bisa dilihat di section Portofolio — ada landing page gym & alat fitness, ' +
                'klinik kecantikan, bengkel mobil, bimbel, dan lainnya, lengkap dengan tampilannya. ' +
                'Saya arahkan ke sana sekarang.',
            action: { label: 'Lihat Portofolio', portfolio: true, ink: true }
        },
        {
            id: 'maps',
            keys: ['google maps', 'maps', 'gbp', 'profil bisnis', 'local seo', 'muncul di google', 'peringkat', 'ranking', 'nomor 1'],
            answer: 'Layanan Google Maps & Local SEO (Rp 250.000, ±3 hari kerja) merapikan profil bisnis Anda ' +
                'supaya mudah ditemukan pelanggan di sekitar: data usaha, kategori, kata kunci, foto, jam buka, ' +
                'dan tombol telepon/rute/chat.\n\n' +
                'Kami tidak menjanjikan peringkat nomor 1 karena itu ditentukan Google — yang kami pastikan ' +
                'profil Anda lengkap, benar, dan punya peluang terbaik untuk ditemukan.',
            action: WA_ACTION
        },
        {
            id: 'chatbot',
            keys: ['chatbot', 'ai agent', 'bot wa', 'otomatis', 'auto reply', 'balas chat'],
            answer: 'AI Agent Chatbot 24/7 (Rp 350.000, ±3 hari kerja) dihubungkan ke WhatsApp bisnis Anda ' +
                'dan dilatih sesuai data produk/jasa Anda. Chatbot menjawab pertanyaan calon pembeli secara ' +
                'otomatis 24 jam, menjawab FAQ, dan membantu kualifikasi leads — termasuk saat Anda tidur.',
            action: WA_ACTION
        },
        {
            id: 'website',
            keys: ['website', 'landing page', 'company profile', 'toko online', 'situs'],
            answer: 'Pilihan website kami:\n' +
                '• Landing Page Sales — Rp 500.000 (±3 hari kerja), fokus mendatangkan chat/order\n' +
                '• Website Company Profile — Rp 1.200.000 (±5 hari kerja), profil usaha lengkap\n\n' +
                'Bisa ditambah integrasi form booking & WhatsApp auto message (+Rp 300.000).',
            action: WA_ACTION
        },
        {
            id: 'bayar',
            keys: ['bayar', 'pembayaran', 'dp', 'transfer', 'escrow', 'fastwork', 'cicil'],
            answer: 'Pembayaran fleksibel: DP 50% di awal pengerjaan, pelunasan 50% setelah website/sistem ' +
                'selesai diuji dan siap diluncurkan. Anda juga bisa memakai platform escrow resmi seperti Fastwork.'
        },
        {
            id: 'garansi',
            keys: ['garansi', 'maintenance', 'perawatan', 'support', 'rusak', 'bug', 'error'],
            answer: 'Ada garansi pemeliharaan & IT support gratis hingga 3 bulan pasca serah terima, ' +
                'untuk memastikan sistem berjalan lancar tanpa kendala teknis (bug fixing).'
        },
        {
            id: 'area',
            keys: ['area', 'lokasi', 'dimana', 'di mana', 'kota', 'remote', 'luar kota', 'alamat'],
            answer: 'Kami melayani secara remote untuk bisnis di seluruh Indonesia — konsultasi, pengerjaan, ' +
                'dan serah terima semua bisa lewat WhatsApp dan online.'
        },
        {
            id: 'jam',
            keys: ['jam', 'operasional', 'buka', 'tutup', 'kapan', 'online'],
            answer: 'Jam operasional kami 08.00–20.00 WIB, dengan support 24/7. ' +
                'Di luar jam itu, chat WhatsApp tetap bisa dikirim dan akan dibalas pada jam operasional.',
            action: WA_ACTION
        },
        {
            id: 'halo',
            keys: ['halo', 'hai', 'hello', 'pagi', 'siang', 'sore', 'malam', 'assalamualaikum'],
            answer: 'Halo! Saya asisten virtual Marsekal ID. Silakan tanya soal layanan, harga, ' +
                'lama pengerjaan, atau cara order — atau ketuk salah satu tombol pertanyaan di bawah.'
        }
    ];
    var FALLBACK = {
        answer: 'Maaf, saya belum bisa menjawab pertanyaan itu. Saya bot FAQ sederhana — ' +
            'untuk pertanyaan lebih detail, silakan chat langsung dengan tim kami lewat WhatsApp, konsultasi awal gratis.',
        action: WA_ACTION
    };

    function findAnswer(text) {
        var q = ' ' + text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ') + ' ';
        var best = null, bestScore = 0;
        FAQ.forEach(function (item) {
            var score = 0;
            item.keys.forEach(function (k) {
                /* batas kata: 'cara' tidak cocok di dalam 'secara' */
                if (q.indexOf(' ' + k + ' ') !== -1) score += k.length;
            });
            if (score > bestScore) { bestScore = score; best = item; }
        });
        return bestScore > 0 ? best : FALLBACK;
    }

    /* ---------- Bangun UI ---------- */
    var root = el('div', 'mid-bot');

    var launcher = el('button', 'mid-bot-launcher');
    launcher.type = 'button';
    launcher.setAttribute('aria-label', 'Buka asisten virtual Marsekal ID');
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-haspopup', 'dialog');
    launcher.appendChild(icon('chat'));
    launcher.appendChild(el('span', 'mid-bot-dot'));
    launcher.appendChild(el('span', 'mid-bot-tip', 'Tanya Asisten'));

    var panel = el('section', 'mid-bot-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Asisten Virtual Marsekal ID');
    panel.hidden = true;

    var head = el('div', 'mid-bot-head');
    head.appendChild(el('div', 'mid-bot-avatar', 'M'));
    var headText = el('div', 'mid-bot-head-text');
    headText.appendChild(el('div', 'mid-bot-title', 'Asisten Virtual'));
    headText.appendChild(el('div', 'mid-bot-sub', 'Marsekal ID · jawaban otomatis, bukan manusia'));
    head.appendChild(headText);
    var closeBtn = el('button', 'mid-bot-close');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Tutup asisten virtual');
    closeBtn.appendChild(icon('close'));
    head.appendChild(closeBtn);

    var msgs = el('div', 'mid-bot-msgs');
    msgs.setAttribute('aria-live', 'polite');
    msgs.setAttribute('aria-label', 'Percakapan dengan asisten virtual');

    var chips = el('div', 'mid-bot-chips');
    FAQ.filter(function (i) { return i.chip; }).forEach(function (item) {
        var chip = el('button', 'mid-bot-chip', item.chip);
        chip.type = 'button';
        chip.addEventListener('click', function () { ask(item.chip, item); });
        chips.appendChild(chip);
    });

    var form = el('form', 'mid-bot-form');
    var label = el('label', 'mid-bot-sr', 'Tulis pertanyaan Anda');
    label.htmlFor = 'mid-bot-input';
    var input = el('input', 'mid-bot-input');
    input.id = 'mid-bot-input';
    input.type = 'text';
    input.placeholder = 'Tulis pertanyaan…';
    input.autocomplete = 'off';
    input.maxLength = 300;
    var sendBtn = el('button', 'mid-bot-send');
    sendBtn.type = 'submit';
    sendBtn.setAttribute('aria-label', 'Kirim pertanyaan');
    sendBtn.appendChild(icon('send'));
    form.appendChild(label);
    form.appendChild(input);
    form.appendChild(sendBtn);

    panel.appendChild(head);
    panel.appendChild(msgs);
    panel.appendChild(chips);
    panel.appendChild(form);
    root.appendChild(panel);
    root.appendChild(launcher);
    document.body.appendChild(root);

    /* ---------- Perilaku chat ---------- */
    var greeted = false;
    function scrollDown() { msgs.scrollTop = msgs.scrollHeight; }

    function addBubble(who, text, action) {
        var row = el('div', 'mid-bot-row ' + (who === 'user' ? 'mid-bot-user' : 'mid-bot-bot'));
        var bubble = el('div', 'mid-bot-bubble');
        bubble.appendChild(document.createTextNode(text));
        if (action) {
            bubble.appendChild(document.createElement('br'));
            if (action.portfolio) {
                var btn = el('button', 'mid-bot-action mid-bot-action-ink', action.label);
                btn.type = 'button';
                btn.addEventListener('click', goToPortfolio);
                bubble.appendChild(btn);
            } else {
                var a = el('a', 'mid-bot-action' + (action.ink ? ' mid-bot-action-ink' : ''));
                a.href = action.href;
                if (action.wa) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
                if (action.wa) a.appendChild(icon('wa'));
                a.appendChild(document.createTextNode(action.label));
                bubble.appendChild(a);
            }
        }
        row.appendChild(bubble);
        msgs.appendChild(row);
        scrollDown();
        return row;
    }

    /* Arahkan ke section portofolio: tutup panel, lalu smooth-scroll.
       Di halaman layanan (tanpa #portofolio) navigasi ke homepage section-nya. */
    var portfolioTimer = null;
    function cancelPortfolioTimer() {
        if (portfolioTimer) { window.clearTimeout(portfolioTimer); portfolioTimer = null; }
    }
    function goToPortfolio() {
        cancelPortfolioTimer();
        var target = document.getElementById('portofolio');
        closePanel(false); /* jangan refocus launcher — fokusnya melawan scroll */
        if (!target) { window.location.href = PORTFOLIO_LINK; return; }
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        if (window.history && history.replaceState) {
            history.replaceState(null, '', '#portofolio');
        }
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        window.setTimeout(function () { target.focus({ preventScroll: true }); },
            reducedMotion ? 60 : 750);
    }

    function botReply(item) {
        var typingRow = el('div', 'mid-bot-row mid-bot-bot');
        var typingBubble = el('div', 'mid-bot-bubble');
        var typing = el('span', 'mid-bot-typing');
        typing.setAttribute('aria-label', 'Asisten sedang mengetik');
        typing.appendChild(el('span')); typing.appendChild(el('span')); typing.appendChild(el('span'));
        typingBubble.appendChild(typing);
        typingRow.appendChild(typingBubble);
        msgs.appendChild(typingRow);
        scrollDown();
        window.setTimeout(function () {
            typingRow.remove();
            addBubble('bot', item.answer, item.action);
            /* Jawaban portofolio: arahkan otomatis sesaat setelah jawaban tampil,
               kecuali pengunjung berinteraksi lagi (timer dibatalkan di ask/close/input). */
            if (item.action && item.action.portfolio) {
                cancelPortfolioTimer();
                portfolioTimer = window.setTimeout(goToPortfolio, reducedMotion ? 900 : 1400);
            }
        }, reducedMotion ? 60 : 650);
    }

    function ask(text, preset) {
        cancelPortfolioTimer();
        addBubble('user', text);
        botReply(preset || findAnswer(text));
    }

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var text = input.value.trim();
        if (!text) return;
        input.value = '';
        ask(text);
    });
    /* Pengunjung mulai mengetik = batalkan arah otomatis ke portofolio */
    input.addEventListener('input', cancelPortfolioTimer);

    /* ---------- Buka / tutup panel ---------- */
    var isOpen = false;
    function openPanel() {
        isOpen = true;
        panel.hidden = false;
        requestAnimationFrame(function () { panel.classList.add('mid-bot-open'); });
        launcher.setAttribute('aria-expanded', 'true');
        launcher.setAttribute('aria-label', 'Tutup asisten virtual Marsekal ID');
        if (!greeted) {
            greeted = true;
            botReply({
                answer: 'Halo, selamat datang di Marsekal ID. Saya asisten virtual (bot FAQ) — ' +
                    'saya bisa membantu soal layanan, harga, lama pengerjaan, dan cara order.\n\n' +
                    'Silakan ketuk pertanyaan di bawah atau tulis pertanyaan Anda.'
            });
        }
        window.setTimeout(function () { input.focus(); }, reducedMotion ? 0 : 220);
    }
    function closePanel(refocus) {
        cancelPortfolioTimer();
        isOpen = false;
        panel.classList.remove('mid-bot-open');
        launcher.setAttribute('aria-expanded', 'false');
        launcher.setAttribute('aria-label', 'Buka asisten virtual Marsekal ID');
        window.setTimeout(function () { if (!isOpen) panel.hidden = true; }, reducedMotion ? 0 : 210);
        if (refocus !== false) launcher.focus();
    }
    launcher.addEventListener('click', function () { isOpen ? closePanel() : openPanel(); });
    /* Deep-link: ?bot=open membuka panel otomatis (mis. dari iklan/tautan kampanye) */
    if (/[?&]bot=open\b/.test(location.search)) {
        window.setTimeout(openPanel, 600);
    }
    closeBtn.addEventListener('click', closePanel);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && isOpen) closePanel();
    });
    /* Jaga fokus tetap di dalam panel saat terbuka (Tab berputar) */
    panel.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab') return;
        var focusables = panel.querySelectorAll('button, a[href], input');
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
})();
