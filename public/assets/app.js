/* ============================================================
   Docteur Samira Haouam — Prototype app
   Rend public/data/content.json en français et en arabe (LTR / RTL)
   ============================================================ */
(function () {
  'use strict';

  var DATA = null;
  var lang = 'fr';
  var currentGallery = [];

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function ic(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
  }
  function t() { return DATA[lang]; }
  function c() { return DATA.contact; }
  function waLink(text) {
    return 'https://wa.me/' + c().whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  /* ---------------- Renderers ---------------- */
  function renderTopbar() {
    var d = t();
    $('#topAddr').textContent = d.topbar.address;
    $('#topPhone').innerHTML = ic('phone') + '<span>' + esc(d.topbar.phone) + '</span>';
    $('#topPhone').href = 'tel:' + c().phones[0].tel;
    $('#topIg').href = c().instagram;
    $('#topFb').href = c().facebook;
  }

  function renderBrand() {
    var d = t();
    $('#brandLogo').src = DATA.meta.logo;
    $('#brandLogo').alt = d.brand.logoAlt;
    $('#brandName').textContent = d.brand.name;
    $('#brandSub').textContent = d.brand.sub;
    $('#footLogo').src = DATA.meta.logo;
    $('#footLogo').alt = d.brand.logoAlt;
    $('#footName').textContent = d.brand.name;
    $('#footSub').textContent = d.brand.sub;
  }

  function renderNav() {
    var d = t();
    var links = d.nav.map(function (n) {
      return '<a href="' + n.href + '">' + esc(n.label) + '</a>';
    }).join('');
    $('#mainNav').innerHTML = links;
    $('#mobileNav').innerHTML = d.nav.map(function (n) {
      return '<a href="' + n.href + '">' + esc(n.label) + ic('chevron', 'ic-arrow') + '</a>';
    }).join('');
    $('#headerCta').innerHTML = ic('calendar') + '<span>' + esc(d.navCta) + '</span>';
    $('#mobileCta').innerHTML = ic('calendar') + '<span>' + esc(d.navCta) + '</span>';
    $('#mobileCta').href = '#contact';
    $('#mobileLang').innerHTML = ic('globe') + '<span>' + esc(d.ui.langSwitch) + '</span>';
    $('#mobileLang').setAttribute('aria-label', d.ui.langSwitchLabel);
    $('#headerCta').href = '#contact';
    var lb = $('#langBtn');
    lb.innerHTML = ic('globe') + '<span>' + esc(d.ui.langSwitch) + '</span>';
    lb.setAttribute('aria-label', d.ui.langSwitchLabel);
  }

  function renderHero() {
    var d = t(), h = d.hero;
    $('#heroBadge').innerHTML = '<i></i>' + esc(h.badge);
    $('#heroTitle').innerHTML = esc(h.titleTop) + '<span class="accent">' + esc(h.titleAccent) + '</span>';
    $('#heroText').textContent = h.text;
    $('#heroPrimary').innerHTML = ic('calendar') + '<span>' + esc(h.primaryCta) + '</span>';
    $('#heroPrimary').href = '#contact';
    $('#heroSecondary').innerHTML = ic('phone') + '<span>' + esc(h.secondaryCta) + '</span>';
    $('#heroSecondary').href = 'tel:' + c().phones[0].tel;
    $('#heroSpecs').innerHTML = h.specialties.map(function (s) {
      return '<span class="chip">' + ic('leaf') + esc(s) + '</span>';
    }).join('');
    $('#heroStats').innerHTML = h.stats.map(function (s) {
      return '<div><strong>' + esc(s.value) + '</strong><span>' + esc(s.label) + '</span></div>';
    }).join('');
    $('#heroNote').innerHTML = ic('calendar') + '<span>' + esc(h.note) + '</span>';
    $('#heroLogo').src = DATA.meta.logo;
    $('#heroLogo').alt = d.brand.logoAlt;
    $('#fcTop').innerHTML = '<span class="float-icon">' + ic('leaf') + '</span><span><small>' + esc(h.cardBadge) + '</small><strong>' + esc(d.brand.name) + '</strong></span>';
    $('#fcBottom').innerHTML = '<span class="float-icon">' + ic('pin') + '</span><span><strong>' + esc(h.cardTitle) + '</strong><small style="letter-spacing:0;text-transform:none;font-size:.78rem;color:var(--muted)">' + esc(h.cardText) + '</small></span>';
  }

  function renderTrust() {
    $('#trustGrid').innerHTML = t().trust.map(function (x, i) {
      return '<article class="trust-card reveal" style="transition-delay:' + (i * 70) + 'ms"><span class="trust-icon">' + ic(x.icon, x.icon === 'whatsapp' ? 'ic--fill' : '') + '</span><h3>' + esc(x.title) + '</h3><p>' + esc(x.text) + '</p></article>';
    }).join('');
  }

  function renderAbout() {
    var d = t(), a = d.about;
    $('#aboutEyebrow').textContent = a.eyebrow;
    $('#aboutTitle').textContent = a.title;
    $('#aboutText').innerHTML = a.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    $('#aboutCheckTitle').textContent = a.checklistTitle;
    $('#aboutChecklist').innerHTML = a.checklist.map(function (x) {
      return '<li>' + ic('check') + '<span>' + esc(x) + '</span></li>';
    }).join('');
    $('#aboutFacts').innerHTML = a.facts.map(function (f) {
      var ltr = (f.icon === 'phone' || f.icon === 'mail') ? ' class="ltr"' : '';
      return '<div class="fact">' + ic(f.icon) + '<div><small>' + esc(f.label) + '</small><span' + ltr + '>' + esc(f.value) + '</span></div></div>';
    }).join('');
    $('#aboutImg').src = 'images/client/flyer-cabinet.png';
    $('#aboutImg').alt = a.imageAlt;
    $('#expBadge').innerHTML = '<strong>20+</strong><span>' + esc(lang === 'ar' ? 'سنة من الخبرة' : 'ans d’expérience') + '</span>';
  }

  function renderMedical() {
    var d = t(), m = d.medical;
    $('#medEyebrow').textContent = m.eyebrow;
    $('#medTitle').textContent = m.title;
    $('#medText').textContent = m.text;
    $('#medicalGrid').innerHTML = m.items.map(function (it, i) {
      if (!it.image) {
        return '<article class="svc-card svc-card--teal reveal" style="transition-delay:' + (i * 60) + 'ms">' +
          '<span class="svc-tag">' + esc(it.tag) + '</span>' +
          '<div class="svc-body"><span class="svc-icon">' + ic(it.icon) + '</span><h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p></div></article>';
      }
      return '<article class="svc-card reveal" style="transition-delay:' + (i * 60) + 'ms">' +
        '<div class="svc-media"><img src="' + esc(it.image) + '" alt="' + esc(it.imageAlt) + '" loading="lazy" decoding="async"><span class="svc-tag">' + esc(it.tag) + '</span></div>' +
        '<div class="svc-body"><h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p></div></article>';
    }).join('');
  }

  function renderAesthetic() {
    var d = t(), a = d.aesthetic;
    $('#aesEyebrow').textContent = a.eyebrow;
    $('#aesTitle').textContent = a.title;
    $('#aesText').textContent = a.text;
    $('#aesGrid').innerHTML = a.items.map(function (it, i) {
      return '<article class="aes-card reveal" style="transition-delay:' + (i * 70) + 'ms">' +
        '<div class="aes-media"><img src="' + esc(it.image) + '" alt="' + esc(it.imageAlt) + '" loading="lazy" decoding="async"><span class="aes-num">0' + (i + 1) + '</span></div>' +
        '<div class="aes-body"><span class="aes-icon">' + ic(it.icon) + '</span><h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p></div></article>';
    }).join('');
    $('#aesNote').innerHTML = ic('info') + '<span>' + esc(a.disclaimer) + '</span>';
    var cta = $('#aesCta');
    cta.innerHTML = ic('sparkles') + '<span>' + esc(a.cta) + '</span>';
    cta.href = '#contact';
    cta.onclick = function () {
      setTimeout(function () {
        var sel = $('#fReason');
        if (sel) { sel.value = sel.options[4] ? sel.options[4].value : sel.options[sel.options.length - 1].value; }
      }, 60);
    };
  }

  function renderApproach() {
    var d = t(), a = d.approach;
    $('#aprEyebrow').textContent = a.eyebrow;
    $('#aprTitle').textContent = a.title;
    $('#aprText').textContent = a.text;
    $('#aprImg').src = 'images/stock/green-leaves.jpg';
    $('#aprImg').alt = a.imageAlt;
    $('#aprQuote').innerHTML = ic('leaf') + '<p>' + esc(lang === 'ar' ? '«النتيجة الطبيعية»: جمال يظهر ولا يُفتعل.' : '“Le résultat naturel : une beauté qui se devine, jamais forcée.”') + '</p><small>' + esc(d.brand.name) + '</small>';
    $('#pillars').innerHTML = a.pillars.map(function (p, i) {
      return '<article class="pillar reveal" style="transition-delay:' + (i * 70) + 'ms"><span class="pillar-icon">' + ic(p.icon) + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.text) + '</p></article>';
    }).join('');
  }

  function renderGallery() {
    var d = t(), g = d.gallery;
    $('#galEyebrow').textContent = g.eyebrow;
    $('#galTitle').textContent = g.title;
    $('#galText').textContent = g.text;
    currentGallery = g.items;
    var hero = g.items[0];
    var rest = g.items.slice(1);
    $('#galleryHero').innerHTML = '<img src="' + esc(hero.src) + '" alt="' + esc(hero.alt) + '" loading="lazy" decoding="async"><div class="gallery-cap">' + esc(hero.caption) + '</div>';
    $('#galleryHero').setAttribute('data-index', '0');
    $('#galleryHero').setAttribute('aria-label', g.items[0].caption);
    $('#galleryGrid').innerHTML = rest.map(function (it, i) {
      return '<button type="button" class="gallery-item reveal" data-index="' + (i + 1) + '" style="transition-delay:' + (i * 60) + 'ms" aria-label="' + esc(it.caption) + '"><img src="' + esc(it.src) + '" alt="' + esc(it.alt) + '" loading="lazy" decoding="async"><span class="gallery-cap">' + esc(it.caption) + '</span></button>';
    }).join('');
    $('#galNote').innerHTML = ic('zoom') + '<span>' + esc(g.note) + '</span>';
    bindGallery();
  }

  function renderContact() {
    var d = t(), ct = d.contact, info = ct.info, f = ct.form;
    $('#ctEyebrow').textContent = ct.eyebrow;
    $('#ctTitle').textContent = ct.title;
    $('#ctText').textContent = ct.text;

    var phones = c().phones.map(function (p) {
      return '<a class="val" href="tel:' + esc(p.tel) + '">' + esc(p.display) + '</a>';
    }).join('');
    $('#ctInfo').innerHTML =
      '<div class="info-card reveal"><span class="info-icon">' + ic('pin') + '</span><div class="info-body"><small>' + esc(info.addressTitle) + '</small><strong>' + esc(info.address) + '</strong><a class="sub" href="' + esc(c().mapsUrl) + '" target="_blank" rel="noopener">' + ic('map', 'ic-arrow') + esc(info.directions) + '</a></div></div>' +
      '<div class="info-card reveal" style="transition-delay:80ms"><span class="info-icon">' + ic('whatsapp', 'ic--fill') + '</span><div class="info-body"><small>' + esc(info.phoneTitle) + '</small><div class="info-phones">' + phones + '</div><a class="sub" href="' + waLink(d.ui.waIntro) + '" target="_blank" rel="noopener">' + ic('whatsapp', 'ic--fill') + 'WhatsApp</a></div></div>' +
      '<div class="info-card reveal" style="transition-delay:160ms"><span class="info-icon">' + ic('mail') + '</span><div class="info-body"><small>' + esc(info.emailTitle) + '</small><a class="val" href="mailto:' + esc(c().email) + '">' + esc(c().email) + '</a></div></div>' +
      '<div class="info-card reveal" style="transition-delay:240ms"><span class="info-icon">' + ic('share') + '</span><div class="info-body"><small>' + esc(info.socialTitle) + '</small><div class="social-row"><a class="social-pill" href="' + esc(c().instagram) + '" target="_blank" rel="noopener">' + ic('instagram') + esc(info.instagram) + '</a><a class="social-pill" href="' + esc(c().facebook) + '" target="_blank" rel="noopener">' + ic('facebook') + esc(info.facebook) + '</a></div></div></div>';

    // form labels
    $('#fNameLabel').innerHTML = esc(f.name) + ' <span class="req">*</span>';
    $('#fName').placeholder = f.namePlaceholder;
    $('#fPhoneLabel').innerHTML = esc(f.phone) + ' <span class="req">*</span>';
    $('#fPhone').placeholder = f.phonePlaceholder;
    $('#fReasonLabel').textContent = f.reason;
    var prevReason = $('#fReason').value;
    $('#fReason').innerHTML = f.reasons.map(function (r, i) {
      return '<option value="' + esc(r) + '"' + (i === 0 ? ' selected' : '') + '>' + esc(r) + '</option>';
    }).join('');
    if (prevReason) {
      $all('#fReason option').forEach(function (o) { if (o.value === prevReason || o.textContent === prevReason) o.selected = true; });
    }
    $('#fMessageLabel').textContent = f.message;
    $('#fMessage').placeholder = f.messagePlaceholder;
    $('#fSubmit').innerHTML = ic('whatsapp', 'ic--fill') + '<span>' + esc(f.submit) + '</span>';
    $('#fNote').innerHTML = ic('lock') + '<span>' + esc(f.note) + '</span>';
    $('#fError').innerHTML = ic('info') + '<span>' + esc(f.error) + '</span>';

    // success panel
    $('#sTitle').textContent = ct.success.title;
    $('#sText').textContent = ct.success.text;
    $('#sWa').innerHTML = ic('whatsapp', 'ic--fill') + '<span>' + esc(ct.success.wa) + '</span>';
    $('#sCall').innerHTML = ic('phone') + '<span>' + esc(ct.success.call) + '</span>';
    $('#sCall').href = 'tel:' + c().phones[0].tel;
    $('#sAgain').textContent = ct.success.again;
    var card = $('#formCard');
    if (card.classList.contains('sent') && card.getAttribute('data-wa')) {
      $('#sWa').href = card.getAttribute('data-wa');
    }
  }

  function renderFooter() {
    var d = t(), ft = d.footer, ct = d.contact.info;
    $('#footAbout').textContent = ft.about;
    $('#footLinksTitle').textContent = ft.linksTitle;
    $('#footLinks').innerHTML = d.nav.map(function (n) { return '<a href="' + n.href + '">' + esc(n.label) + '</a>'; }).join('');
    $('#footContactTitle').textContent = ft.contactTitle;
    $('#footContact').innerHTML =
      '<li>' + ic('pin') + '<span>' + esc(d.topbar.address) + '</span></li>' +
      '<li>' + ic('phone') + '<span><a href="tel:' + esc(c().phones[0].tel) + '">' + esc(c().phones[0].display) + '</a><br><a href="tel:' + esc(c().phones[1].tel) + '">' + esc(c().phones[1].display) + '</a></span></li>' +
      '<li>' + ic('mail') + '<a href="mailto:' + esc(c().email) + '">' + esc(c().email) + '</a></li>';
    $('#footSocialTitle').textContent = ft.socialTitle;
    $('#footSocials').innerHTML =
      '<a href="' + esc(c().instagram) + '" target="_blank" rel="noopener" aria-label="Instagram">' + ic('instagram') + '</a>' +
      '<a href="' + esc(c().facebook) + '" target="_blank" rel="noopener" aria-label="Facebook">' + ic('facebook') + '</a>' +
      '<a href="' + waLink('') + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + ic('whatsapp', 'ic--fill') + '</a>';
    $('#footNote').textContent = ct.socialTitle + ' : ' + d.brand.name;
    $('#footLegal').textContent = ft.legal;
    $('#footDisclaimer').textContent = ft.disclaimer;
    $('#footCredit').innerHTML = '<strong>' + esc(ft.credit) + '</strong>';
  }

  function renderFloat() {
    var d = t();
    $('#waFloat').href = waLink(d.ui.waIntro);
    $('#waFloat').setAttribute('aria-label', 'WhatsApp — ' + d.ui.bookNow);
  }

  function applyMeta() {
    var d = t();
    document.documentElement.lang = lang;
    document.documentElement.dir = d.dir;
    document.body.classList.toggle('lang-ar', lang === 'ar');
    document.title = d.title;
    var md = $('#metaDesc'); if (md) md.setAttribute('content', d.description);
    var ogt = $('meta[property="og:title"]'); if (ogt) ogt.setAttribute('content', d.brand.name + ' | ' + d.brand.sub);
    var ogd = $('meta[property="og:description"]'); if (ogd) ogd.setAttribute('content', d.description);
  }

  var revealTicking = false;
  function revealInView() {
    revealTicking = false;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    $all('.reveal:not(.in)').forEach(function (e) {
      var r = e.getBoundingClientRect();
      if (r.top < vh * 0.96 && r.bottom > 0) e.classList.add('in');
    });
  }
  function queueReveal() {
    if (revealTicking) return;
    revealTicking = true;
    (window.requestAnimationFrame || window.setTimeout)(revealInView, 16);
  }
  var revealGlobalsBound = false;
  function setupReveal() {
    var els = $all('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    els.forEach(function (e) { io.observe(e); });
    if (!revealGlobalsBound) {
      revealGlobalsBound = true;
      window.addEventListener('scroll', queueReveal, { passive: true });
      window.addEventListener('resize', queueReveal);
      window.addEventListener('load', queueReveal);
    }
    revealInView();
    setTimeout(revealInView, 350);
    setTimeout(revealInView, 1400);
  }

  /* ---------------- Gallery lightbox ---------------- */
  var lbIndex = 0;
  function openLightbox(i) {
    var items = currentGallery;
    if (!items.length) return;
    lbIndex = (i + items.length) % items.length;
    var it = items[lbIndex];
    $('#lbImg').src = it.src;
    $('#lbImg').alt = it.alt || it.caption;
    $('#lbCap').textContent = it.caption;
    var lb = $('#lightbox');
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#lbClose').focus();
  }
  function closeLightbox() {
    var lb = $('#lightbox');
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function bindGallery() {
    $all('[data-index]', $('#galerie')).forEach(function (el) {
      el.addEventListener('click', function () { openLightbox(parseInt(el.getAttribute('data-index'), 10) || 0); });
      el.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && el.tagName !== 'BUTTON') { e.preventDefault(); openLightbox(parseInt(el.getAttribute('data-index'), 10) || 0); }
      });
    });
  }
  function setupLightbox() {
    $('#lbClose').addEventListener('click', closeLightbox);
    $('#lbPrev').addEventListener('click', function () { openLightbox(lbIndex - 1); });
    $('#lbNext').addEventListener('click', function () { openLightbox(lbIndex + 1); });
    $('#lightbox').addEventListener('click', function (e) { if (e.target === $('#lightbox')) closeLightbox(); });
    document.addEventListener('keydown', function (e) {
      var lb = $('#lightbox');
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') openLightbox(lbIndex + 1);
      if (e.key === 'ArrowLeft') openLightbox(lbIndex - 1);
    });
  }

  /* ---------------- Booking form ---------------- */
  function setupForm() {
    var form = $('#bookForm');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = t(), ui = d.ui;
      var name = $('#fName').value.trim();
      var phone = $('#fPhone').value.trim();
      var reason = $('#fReason').value;
      var msg = $('#fMessage').value.trim();
      var err = $('#fError');
      $('#fieldName').classList.toggle('invalid', !name);
      $('#fieldPhone').classList.toggle('invalid', !phone);
      if (!name || !phone) { err.classList.add('show'); (name ? $('#fPhone') : $('#fName')).focus(); return; }
      err.classList.remove('show');
      var lines = [ui.waIntro, '', ui.waName + ' : ' + name, ui.waPhone + ' : ' + phone, ui.waReason + ' : ' + reason];
      if (msg) lines.push(ui.waMessage + ' : ' + msg);
      var url = waLink(lines.join('\n'));
      var card = $('#formCard');
      card.classList.add('sent');
      card.setAttribute('data-wa', url);
      $('#sWa').href = url;
      if (typeof card.scrollIntoView === 'function') { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      window.open(url, '_blank', 'noopener');
    });
    $('#sAgain').addEventListener('click', function () {
      var card = $('#formCard');
      card.classList.remove('sent');
      card.removeAttribute('data-wa');
      $('#bookForm').reset();
      $('#fName').focus();
    });
    ['fName', 'fPhone'].forEach(function (id) {
      $('#' + id).addEventListener('input', function () {
        $(this).closest('.field').classList.remove('invalid');
        $('#fError').classList.remove('show');
      });
    });
  }

  /* ---------------- Header, menu, scrollspy ---------------- */
  function setupChrome() {
    var header = $('#header');
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 12); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var burger = $('#burger');
    var menu = $('#mobileMenu');
    function setMenu(open) {
      menu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
    menu.addEventListener('click', function (e) { if (e.target === menu) setMenu(false); });
    $all('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

    // scrollspy
    var sections = $all('main section[id]');
    if ('IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var id = '#' + en.target.id;
          $all('#mainNav a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
      sections.forEach(function (s) { spy.observe(s); });
    }
  }

  /* ---------------- Language ---------------- */
  function setLang(next, save) {
    if (!DATA[next]) next = 'fr';
    lang = next;
    if (save !== false) { try { localStorage.setItem('drhaouam_lang', lang); } catch (e) {} }
    applyMeta();
    renderBrand();
    renderTopbar();
    renderNav();
    renderHero();
    renderTrust();
    renderAbout();
    renderMedical();
    renderAesthetic();
    renderApproach();
    renderGallery();
    renderContact();
    renderFooter();
    renderFloat();
    setupReveal();
    var lb = $('#lightbox');
    if (lb) { lb.setAttribute('aria-label', t().ui.lightbox); }
    $('#lbClose').setAttribute('aria-label', t().ui.close);
    $('#lbPrev').setAttribute('aria-label', t().ui.prev);
    $('#lbNext').setAttribute('aria-label', t().ui.next);
    $('#burger').setAttribute('aria-label', t().ui.menu);
  }

  function toggleLang() { setLang(lang === 'fr' ? 'ar' : 'fr', true); }

  /* ---------------- Boot ---------------- */
  function boot() {
    if (!DATA) return;
    var saved = null;
    try { saved = localStorage.getItem('drhaouam_lang'); } catch (e) {}
    lang = saved && DATA[saved] ? saved : DATA.meta.defaultLang;
    applyMeta();
    renderBrand(); renderTopbar(); renderNav(); renderHero(); renderTrust(); renderAbout();
    renderMedical(); renderAesthetic(); renderApproach(); renderGallery(); renderContact(); renderFooter(); renderFloat();
    setupReveal(); setupLightbox(); setupForm(); setupChrome();
    $('#langBtn').addEventListener('click', toggleLang);
    $('#mobileLang').addEventListener('click', function () { toggleLang(); closeMenuIfOpen(); });
    var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  }
  function closeMenuIfOpen() {
    var menu = $('#mobileMenu'); if (menu && menu.classList.contains('open')) { menu.classList.remove('open'); $('#burger').setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }
  }

  fetch('data/content.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (json) { DATA = json; boot(); })
    .catch(function (err) {
      var el = $('#bootError');
      if (el) { el.hidden = false; el.textContent = 'Impossible de charger le contenu du site (' + err.message + ').'; }
    });
})();
