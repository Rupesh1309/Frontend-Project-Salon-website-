(function () {

  const navbar     = document.getElementById('siteNavbar');
  const hamburger  = document.getElementById('siteHamburger');
  const mobileMenu = document.getElementById('siteMobileMenu');

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    highlightActiveLink();
  }, { passive: true });

  hamburger.addEventListener('click', function (e) {
    e.stopPropagation();
    var open = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', String(open));
  });

  mobileMenu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) closeMenu();
  });

  function closeMenu() {
    mobileMenu.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 8;
      window.scrollTo({ top: top, behavior: 'smooth' });
      closeMenu();
    });
  });

  function highlightActiveLink() {
    var links    = document.querySelectorAll('.site-nav-link');
    var scrollPos = window.scrollY + navbar.offsetHeight + 40;
    links.forEach(function (link) {
      var sec = document.querySelector(link.getAttribute('href'));
      if (!sec) return;
      link.classList.toggle('active', scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight);
    });
  }

  highlightActiveLink();

  var pricingData = {
    hair: [
      { name: "Women's Haircut",   tag: "Popular", price: "₹499–₹799",     duration: "45 min",  featured: false },
      { name: "Men's Haircut",     tag: null,      price: "₹299–₹499",     duration: "30 min",  featured: true  },
      { name: "Kids' Haircut",     tag: null,      price: "₹199–₹299",     duration: "20 min",  featured: false },
      { name: "Blowout & Style",   tag: "Popular", price: "₹699–₹999",     duration: "60 min",  featured: false },
      { name: "Hair Spa",          tag: null,      price: "₹799–₹1,299",   duration: "60 min",  featured: false },
      { name: "Keratin Treatment", tag: null,      price: "₹2,999–₹4,999", duration: "2–3 hrs", featured: false },
      { name: "Bridal Updo",       tag: null,      price: "₹1,499–₹2,499", duration: "90 min",  featured: false },
      { name: "Head Massage",      tag: null,      price: "₹299–₹499",     duration: "30 min",  featured: false },
    ],
    colour: [
      { name: "Global Colour",  tag: "Popular",  price: "₹1,499–₹2,499", duration: "90 min",  featured: false },
      { name: "Highlights",     tag: null,       price: "₹1,999–₹3,499", duration: "2 hrs",   featured: true  },
      { name: "Balayage",       tag: "Trending", price: "₹2,999–₹5,999", duration: "3 hrs",   featured: false },
      { name: "Root Touch-Up",  tag: null,       price: "₹799–₹1,499",   duration: "60 min",  featured: false },
      { name: "Ombre",          tag: null,       price: "₹2,499–₹4,499", duration: "2.5 hrs", featured: false },
    ],
    skin: [
      { name: "Classic Facial", tag: "Popular", price: "₹799–₹1,299",   duration: "60 min", featured: false },
      { name: "Deep Cleansing", tag: null,      price: "₹999–₹1,599",   duration: "75 min", featured: true  },
      { name: "Anti-Ageing",    tag: "Premium", price: "₹1,999–₹3,499", duration: "90 min", featured: false },
      { name: "Tan Removal",    tag: null,      price: "₹699–₹999",     duration: "45 min", featured: false },
      { name: "Hydra Facial",   tag: "New",     price: "₹2,499–₹3,999", duration: "75 min", featured: false },
    ],
    nails: [
      { name: "Manicure",      tag: "Popular",  price: "₹399–₹699",     duration: "45 min", featured: false },
      { name: "Pedicure",      tag: "Popular",  price: "₹499–₹799",     duration: "60 min", featured: true  },
      { name: "Gel Nails",     tag: null,       price: "₹799–₹1,299",   duration: "75 min", featured: false },
      { name: "Nail Art",      tag: "Trending", price: "₹199–₹599",     duration: "30 min", featured: false },
      { name: "Acrylic Nails", tag: null,       price: "₹1,299–₹2,499", duration: "90 min", featured: false },
    ],
    bridal: [
      { name: "Bridal Makeup",      tag: "Premium", price: "₹8,999–₹14,999", duration: "3 hrs",  featured: true  },
      { name: "Pre-Bridal Package", tag: null,      price: "₹5,999–₹9,999",  duration: "4 hrs",  featured: false },
      { name: "Bridal Updo",        tag: null,      price: "₹1,499–₹2,499",  duration: "90 min", featured: false },
      { name: "Engagement Look",    tag: "Popular", price: "₹3,999–₹6,999",  duration: "2 hrs",  featured: false },
      { name: "Mehendi Service",    tag: null,      price: "₹1,999–₹3,999",  duration: "2 hrs",  featured: false },
    ],
  };

  function renderPricingCards(tab) {
    var grid = document.getElementById('pricingGrid');
    grid.innerHTML = '';
    (pricingData[tab] || []).forEach(function (s) {
      var card = document.createElement('div');
      card.className = 'pricing-card' + (s.featured ? ' featured' : '');
      card.innerHTML =
        '<div class="card-top">' +
          '<span class="card-name">' + s.name + '</span>' +
          (s.tag ? '<span class="card-tag">' + s.tag + '</span>' : '') +
        '</div>' +
        '<div class="card-price">' + s.price + '</div>' +
        '<div class="card-duration">' + s.duration + '</div>';
      grid.appendChild(card);
    });
  }

  document.getElementById('pricingTabs').addEventListener('click', function (e) {
    var btn = e.target.closest('.tab-btn');
    if (!btn) return;
    document.querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    renderPricingCards(btn.dataset.tab);
  });

  renderPricingCards('hair');

  var apptServices = {
    hair: [
      { name: "Women's Haircut",   price: "₹499–₹799",     time: "45 min" },
      { name: "Men's Haircut",     price: "₹299–₹499",     time: "30 min" },
      { name: "Blowout & Style",   price: "₹699–₹999",     time: "60 min" },
      { name: "Hair Spa",          price: "₹799–₹1,299",   time: "60 min" },
      { name: "Keratin Treatment", price: "₹2,999+",       time: "2–3 hrs" },
      { name: "Head Massage",      price: "₹299–₹499",     time: "30 min" },
    ],
    skin: [
      { name: "Classic Facial", price: "₹799–₹1,299",   time: "60 min" },
      { name: "Deep Cleansing", price: "₹999–₹1,599",   time: "75 min" },
      { name: "Anti-Ageing",    price: "₹1,999–₹3,499", time: "90 min" },
      { name: "Hydra Facial",   price: "₹2,499–₹3,999", time: "75 min" },
    ],
    nails: [
      { name: "Manicure",      price: "₹399–₹699",     time: "45 min" },
      { name: "Pedicure",      price: "₹499–₹799",     time: "60 min" },
      { name: "Gel Nails",     price: "₹799–₹1,299",   time: "75 min" },
      { name: "Nail Art",      price: "₹199–₹599",     time: "30 min" },
    ],
    bridal: [
      { name: "Bridal Makeup",      price: "₹8,999+",   time: "3 hrs" },
      { name: "Pre-Bridal Package", price: "₹5,999+",   time: "4 hrs" },
      { name: "Engagement Look",    price: "₹3,999+",   time: "2 hrs" },
      { name: "Mehendi Service",    price: "₹1,999+",   time: "2 hrs" },
    ],
  };

  var allSlots       = ["9:00 AM","9:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","12:00 PM","12:30 PM","2:00 PM","2:30 PM","3:00 PM","3:30 PM","4:00 PM","4:30 PM","5:00 PM","5:30 PM","6:00 PM","6:30 PM"];
  var blockedSlots   = ["10:00 AM","12:30 PM","3:00 PM","5:30 PM"];

  var currentStep     = 1;
  var selectedCat     = 'hair';
  var selectedService = null;
  var selectedStylist = 'any';
  var selectedSlot    = null;

  function showError(id, show) {
    var el = document.getElementById(id);
    if (el) el.classList.toggle('show', show);
  }

  function setInputState(inputEl, checkId, valid) {
    inputEl.classList.toggle('valid', valid);
    inputEl.classList.toggle('invalid', !valid);
    var ch = document.getElementById(checkId);
    if (ch) ch.classList.toggle('show', valid);
  }

  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function validPhone(v) { return /^\d{10}$/.test(v); }

  document.getElementById('apptName').addEventListener('input', function () {
    setInputState(this, 'nameCheck', this.value.trim().length >= 2);
    showError('nameError', false);
  });
  document.getElementById('apptEmail').addEventListener('input', function () {
    setInputState(this, 'emailCheck', validEmail(this.value.trim()));
    showError('emailError', false);
  });
  document.getElementById('apptPhone').addEventListener('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
    setInputState(this, 'phoneCheck', validPhone(this.value));
    showError('phoneError', false);
  });

  function goToStep(n) {
    document.querySelectorAll('.form-step').forEach(function (s) { s.classList.remove('active'); });
    var target = n === 'success' ? document.getElementById('stepSuccess') : document.getElementById('step' + n);
    if (target) target.classList.add('active');

    document.querySelectorAll('.progress-step').forEach(function (s, i) {
      s.classList.remove('active', 'done');
      if (i + 1 < n) s.classList.add('done');
      if (i + 1 === n) s.classList.add('active');
    });
    document.querySelectorAll('.progress-line').forEach(function (l, i) {
      l.classList.toggle('done', i < n - 1);
    });
    currentStep = n;
  }

  document.getElementById('nextBtn1').addEventListener('click', function () {
    var name  = document.getElementById('apptName').value.trim();
    var email = document.getElementById('apptEmail').value.trim();
    var phone = document.getElementById('apptPhone').value.trim();
    var ok = true;

    if (name.length < 2)    { setInputState(document.getElementById('apptName'),  'nameCheck',  false); showError('nameError',  true); ok = false; }
    if (!validEmail(email)) { setInputState(document.getElementById('apptEmail'), 'emailCheck', false); showError('emailError', true); ok = false; }
    if (!validPhone(phone)) { setInputState(document.getElementById('apptPhone'), 'phoneCheck', false); showError('phoneError', true); ok = false; }

    if (ok) { goToStep(2); renderServiceCards(selectedCat); }
  });

  document.getElementById('serviceCategories').addEventListener('click', function (e) {
    var btn = e.target.closest('.cat-btn');
    if (!btn) return;
    document.querySelectorAll('.cat-btn').forEach(function (b) { b.classList.remove('active'); });
    btn.classList.add('active');
    selectedCat = btn.dataset.cat;
    selectedService = null;
    renderServiceCards(selectedCat);
  });

  function renderServiceCards(cat) {
    var container = document.getElementById('serviceCards');
    container.innerHTML = '';
    (apptServices[cat] || []).forEach(function (s) {
      var card = document.createElement('div');
      card.className = 'svc-card' + (selectedService && selectedService.name === s.name ? ' selected' : '');
      card.innerHTML = '<div class="svc-card-name">' + s.name + '</div><div class="svc-card-price">' + s.price + '</div><div class="svc-card-time">' + s.time + '</div>';
      card.addEventListener('click', function () {
        document.querySelectorAll('.svc-card').forEach(function (c) { c.classList.remove('selected'); });
        card.classList.add('selected');
        selectedService = s;
        showError('svcError', false);
      });
      container.appendChild(card);
    });
  }

  document.querySelectorAll('.stylist-card').forEach(function (card) {
    card.addEventListener('click', function () {
      document.querySelectorAll('.stylist-card').forEach(function (c) { c.classList.remove('active'); });
      card.classList.add('active');
      selectedStylist = card.dataset.stylist;
    });
  });

  document.getElementById('nextBtn2').addEventListener('click', function () {
    if (!selectedService) { showError('svcError', true); return; }
    goToStep(3);
    renderTimeSlots();
  });
  document.getElementById('backBtn2').addEventListener('click', function () { goToStep(1); });

  var today = new Date().toISOString().split('T')[0];
  var dateInput = document.getElementById('apptDate');
  dateInput.min   = today;
  dateInput.value = today;
  dateInput.addEventListener('change', renderTimeSlots);

  function renderTimeSlots() {
    var container = document.getElementById('timeSlots');
    container.innerHTML = '';
    selectedSlot = null;
    allSlots.forEach(function (slot) {
      var btn = document.createElement('button');
      btn.className = 'slot-btn';
      btn.textContent = slot;
      if (blockedSlots.includes(slot)) {
        btn.classList.add('unavailable');
        btn.disabled = true;
      } else {
        btn.addEventListener('click', function () {
          document.querySelectorAll('.slot-btn').forEach(function (b) { b.classList.remove('selected'); });
          btn.classList.add('selected');
          selectedSlot = slot;
          showError('slotError', false);
        });
      }
      container.appendChild(btn);
    });
  }

  document.getElementById('backBtn3').addEventListener('click', function () { goToStep(2); });

  document.getElementById('submitBtn').addEventListener('click', function () {
    if (!dateInput.value || !selectedSlot) { showError('slotError', true); return; }

    document.getElementById('submitText').style.display   = 'none';
    document.getElementById('submitLoader').style.display = 'inline';

    setTimeout(function () {
      var name     = document.getElementById('apptName').value.trim();
      var email    = document.getElementById('apptEmail').value.trim();
      var date     = dateInput.value;
      var note     = document.getElementById('apptNote').value.trim();
      var stylist  = selectedStylist === 'any' ? 'Any Available' : selectedStylist.charAt(0).toUpperCase() + selectedStylist.slice(1);
      var formatted = new Date(date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

      document.getElementById('confirmEmail').textContent = email;
      document.getElementById('summaryBox').innerHTML =
        '<strong>Name:</strong> ' + name + '<br>' +
        '<strong>Service:</strong> ' + selectedService.name + ' (' + selectedService.time + ')<br>' +
        '<strong>Price:</strong> ' + selectedService.price + '<br>' +
        '<strong>Date:</strong> ' + formatted + '<br>' +
        '<strong>Time:</strong> ' + selectedSlot + '<br>' +
        '<strong>Stylist:</strong> ' + stylist +
        (note ? '<br><strong>Note:</strong> ' + note : '');

      goToStep('success');
    }, 1400);
  });

  window.resetForm = function () {
    ['apptName','apptEmail','apptPhone','apptNote'].forEach(function (id) { document.getElementById(id).value = ''; });
    document.querySelectorAll('.appt-input').forEach(function (i) { i.classList.remove('valid','invalid'); });
    document.querySelectorAll('.input-check').forEach(function (c) { c.classList.remove('show'); });
    document.querySelectorAll('.field-error').forEach(function (e) { e.classList.remove('show'); });
    document.getElementById('submitText').style.display   = 'inline';
    document.getElementById('submitLoader').style.display = 'none';
    selectedService = null; selectedStylist = 'any'; selectedSlot = null; selectedCat = 'hair';
    document.querySelectorAll('.stylist-card').forEach(function (c) { c.classList.remove('active'); });
    document.querySelector('.stylist-card[data-stylist="any"]').classList.add('active');
    document.querySelectorAll('.cat-btn').forEach(function (c) { c.classList.remove('active'); });
    document.querySelector('.cat-btn[data-cat="hair"]').classList.add('active');
    goToStep(1);
  };


  document.getElementById('footerYear').textContent = new Date().getFullYear();

  function updateSalonStatus() {
    var badge = document.getElementById('salonStatus');
    if (!badge) return;
    var now  = new Date();
    var day  = now.getDay();
    var t    = now.getHours() + now.getMinutes() / 60;
    var open = (day >= 1 && day <= 5) ? (t >= 10 && t < 19) : (day === 0 ? (t >= 9 && t < 22) : false);
    badge.textContent  = open ? '🟢 We\'re Open Now' : '🔴 Currently Closed';
    badge.className    = 'status-badge ' + (open ? 'open-now' : 'closed-now');
  }
  updateSalonStatus();
  setInterval(updateSalonStatus, 60000);

})();
