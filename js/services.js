(function () {
  function scrollToServiceById(id) {
    const el = document.getElementById(id);
    if (!el) return;

    // clear previous highlight
    document.querySelectorAll('.service-highlight')
      .forEach(e => e.classList.remove('service-highlight'));

    // header offset
    const header = document.querySelector('.navbar');
    const headerHeight = header ? header.offsetHeight : 80;
    const offset = headerHeight + 16;

    // scroll to element
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });

    // apply highlight
    el.classList.add('service-highlight');

    // remove highlight + clean URL when clicking outside
    document.addEventListener('click', function handler(evt) {
      if (!el.contains(evt.target) && !popup.contains(evt.target)) {
        el.classList.remove('service-highlight');
        document.removeEventListener('click', handler);

        // clean hash from URL
        const url = new URL(window.location);
        url.hash = '';
        window.history.replaceState({}, '', url);
      }
    });
  }

  function tryScrollFromHash() {
    if (!location.hash) return;
    const id = location.hash.replace('#', '').trim();
    if (!id) return;
    setTimeout(() => scrollToServiceById(id), 200);
  }

  document.addEventListener('DOMContentLoaded', tryScrollFromHash);
  window.addEventListener('hashchange', tryScrollFromHash);

  // expose for later reuse
  window.scrollToServiceById = scrollToServiceById;
})();

// ----------------------
// POPUP LOGIC
// ----------------------

const popup = document.querySelector('.pop-fixed');
const popupBody = document.querySelector('.pop-main');
const closeBtn = document.querySelector('.close-btn');

// animate popup sections
function animatePopupContent() {
  const sections = document.querySelectorAll('.service-popup > *');
  sections.forEach((sec, i) => {
    sec.style.opacity = 0;
    sec.style.transform = "translateY(20px)";
    setTimeout(() => {
      sec.style.transition = "all 0.4s ease";
      sec.style.opacity = 1;
      sec.style.transform = "translateY(0)";
    }, i * 120);
  });
}

// Map of testimonials for each service
const serviceTestimonials = {
  "managed-trading": [
    { img: "https://randomuser.me/api/portraits/men/39.jpg", text: "The managed trading service has given me peace of mind. I no longer worry about market swings because I know my capital is in safe hands.", name: "Lucas D.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/20.jpg", text: "I’ve seen steady returns for months now. The transparency and communication make me feel confident about reinvesting.", name: "Olivia S.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/men/55.jpg", text: "BizVault’s managed trading helped me grow my savings faster than I expected. The team is always available for questions.", name: "Henry P.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/women/33.jpg", text: "I love the regular updates and the easy-to-understand reports. My portfolio has never looked better!", name: "Grace F.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/men/61.jpg", text: "Professional service and consistent results. I recommend BizVault to anyone serious about investing.", name: "Samuel R.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/25.jpg", text: "The managed trading team exceeded my expectations. I feel secure and optimistic about my financial future.", name: "Natalie J.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/men/80.jpg", text: "I was skeptical at first, but the results speak for themselves. BizVault is the real deal!", name: "George M.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/44.jpg", text: "Their strategies are always ahead of the market. I’m glad I joined early.", name: "Sophia L.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/men/22.jpg", text: "The team’s expertise is unmatched. My portfolio has grown steadily every month.", name: "Chris T.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/12.jpg", text: "I recommend BizVault to all my friends. The managed trading service is top-notch.", name: "Julia W.", role: "Client" }
  ],
  "risk-oversight": [
    { img: "https://randomuser.me/api/portraits/men/87.jpg", text: "Their risk oversight team caught issues before they became problems. I feel much safer with them watching my portfolio.", name: "Mason W.", role: "Trader" },
    { img: "https://randomuser.me/api/portraits/women/88.jpg", text: "I highly recommend their risk management. They combine expertise with integrity, which is hard to find in this market.", name: "Ava L.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/men/23.jpg", text: "The risk team is proactive and always keeps me informed. My investments are safer than ever.", name: "Owen C.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/12.jpg", text: "I appreciate the detailed risk reports and the quick response to market changes.", name: "Ella G.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/men/77.jpg", text: "BizVault’s risk oversight is top-notch. I sleep better knowing my assets are protected.", name: "Jack M.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/59.jpg", text: "Their expertise in risk management is unmatched. I trust them completely with my portfolio.", name: "Sophie D.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/men/19.jpg", text: "The oversight team is always available to answer my questions. I feel very secure.", name: "Ethan F.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/women/77.jpg", text: "I’ve never felt more confident in my investments. The risk controls are excellent.", name: "Megan S.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/men/42.jpg", text: "They spotted a market issue before it affected my account. That’s true expertise!", name: "Brian K.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/66.jpg", text: "I trust BizVault’s risk team with my future. They always deliver.", name: "Anna P.", role: "Investor" }
  ],
  "performance-reporting": [
    { img: "https://randomuser.me/api/portraits/men/3.jpg", text: "The reports are clear and detailed. I always know exactly how my funds are performing.", name: "James K.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/89.jpg", text: "I appreciate the consistency of payouts every cycle. The communication was excellent, and I always knew exactly what was happening with my funds.", name: "Sophia T.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/men/41.jpg", text: "Performance reports are always on time and easy to understand. Highly recommended!", name: "Benjamin S.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/19.jpg", text: "I can track my growth every month. The transparency is refreshing.", name: "Chloe V.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/men/29.jpg", text: "The analytics and charts help me make better decisions. Great service!", name: "Logan H.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/45.jpg", text: "I always know where I stand financially thanks to their detailed reports.", name: "Zoe P.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/men/14.jpg", text: "The monthly statements are easy to read and very informative.", name: "Dylan R.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/31.jpg", text: "I love the visual charts in every report. It makes tracking my progress fun!", name: "Lily A.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/men/25.jpg", text: "I can always count on BizVault for honest and accurate reporting.", name: "Ryan S.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/62.jpg", text: "The performance analytics help me plan my next steps. Great tool!", name: "Maya C.", role: "Client" }
  ],
  "secure-transfers": [
    { img: "https://randomuser.me/api/portraits/men/12.jpg", text: "Deposits and withdrawals are always smooth and secure. I trust their process completely.", name: "Ethan B.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/43.jpg", text: "Consistent profits and great client service. It’s rare to find both in one place, but BizVault delivers every time.", name: "Mia R.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/men/15.jpg", text: "Transfers are always quick and hassle-free. I never worry about my money.", name: "William T.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/60.jpg", text: "I appreciate the security measures in place for every transaction.", name: "Emily B.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/men/81.jpg", text: "BizVault’s transfer process is seamless and reliable. Highly recommended.", name: "Alexander N.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/22.jpg", text: "I’ve never had an issue with deposits or withdrawals. The team is always helpful.", name: "Charlotte S.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/men/36.jpg", text: "Every transfer is fast and secure. I’m always impressed.", name: "Oscar D.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/women/81.jpg", text: "I trust BizVault with all my transactions. Never a single problem.", name: "Hannah F.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/men/47.jpg", text: "The withdrawal process is the best I’ve used. Highly recommend!", name: "Isaac J.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/13.jpg", text: "I always get my funds on time. BizVault is reliable and trustworthy.", name: "Sienna Q.", role: "Investor" }
  ],
  "custom-strategies": [
    { img: "https://randomuser.me/api/portraits/men/44.jpg", text: "Their custom strategies matched my goals perfectly. I’ve never felt more in control of my investments.", name: "Noah S.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/36.jpg", text: "BizVault handled my funds with professionalism and integrity. I was kept informed throughout the process, and the returns exceeded my expectations.", name: "Emma W.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/men/72.jpg", text: "The strategy they built for me was unique and effective. I saw results quickly.", name: "Jacob L.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/11.jpg", text: "I love how they tailored everything to my needs. The process was smooth and transparent.", name: "Samantha K.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/men/90.jpg", text: "Custom strategies gave me the confidence to invest more. Great team!", name: "Matthew D.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/27.jpg", text: "I achieved my financial goals faster than I thought possible. Thank you, BizVault!", name: "Victoria E.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/men/11.jpg", text: "The custom plan was exactly what I needed. My returns have been fantastic.", name: "Adam Z.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/women/79.jpg", text: "I appreciate the flexibility in their strategies. It fits my lifestyle perfectly.", name: "Chloe B.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/men/59.jpg", text: "BizVault’s custom approach helped me reach my goals faster.", name: "Nathan E.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/24.jpg", text: "I tell everyone about BizVault’s custom strategies. They really work!", name: "Zara T.", role: "Investor" }
  ],
  "client-support": [
    { img: "https://randomuser.me/api/portraits/men/86.jpg", text: "The support team answered all my questions quickly. They truly care about their clients, and that gave me a lot of peace of mind.", name: "Liam T.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/48.jpg", text: "The dashboard makes it easy to track performance. I always had a clear picture of how my funds were performing and what profits to expect.", name: "Isabella M.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/men/34.jpg", text: "Whenever I need help, support is just a call away. Fast and friendly every time.", name: "David G.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/women/53.jpg", text: "I always get clear answers and helpful advice. The support team is fantastic!", name: "Amelia N.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/men/70.jpg", text: "BizVault’s support is the best I’ve experienced. They really care about their clients’ success.", name: "Daniel S.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/38.jpg", text: "I never feel lost or confused. The support team is always there to guide me.", name: "Ella B.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/men/53.jpg", text: "Support is always available, day or night. I appreciate their dedication.", name: "Alex P.", role: "Investor" },
    { img: "https://randomuser.me/api/portraits/women/41.jpg", text: "I get fast responses to every question. The support team is amazing!", name: "Molly D.", role: "Client" },
    { img: "https://randomuser.me/api/portraits/men/21.jpg", text: "I’ve never had a bad experience with support. They’re always helpful.", name: "Ben H.", role: "Partner" },
    { img: "https://randomuser.me/api/portraits/women/65.jpg", text: "BizVault’s support team is the best in the business. Highly recommended.", name: "Leah S.", role: "Investor" }
  ]
};

// Generate testimonials HTML for a service
function getTestimonials(serviceKey) {
  const testimonials = serviceTestimonials[serviceKey] || [];
  if (!testimonials.length) return '';
  let html = `<div class="container-fluid testimonial pb-5 padding2"><div class="container pb-5 padding-r"><div class="owl-carousel testimonial-carousel wow fadeInUp" data-wow-delay="0.2s">`;
  testimonials.forEach(t => {
    html += `<div class="testimonial-item">
      <div class="testimonial-quote-left ab-left"><i class="fas fa-quote-left fa-2x"></i></div>
      <div class="testimonial-img"><img src="${t.img}" class="img-fluid" alt="Image"></div>
      <div class="testimonial-text"><p class="mb-0">${t.text}</p></div>
      <div class="testimonial-title">
        <div><h4 class="mb-0">${t.name}</h4><p class="mb-0">${t.role}</p></div>
        <div class="d-flex text-primary"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
      </div>
      <div class="testimonial-quote-right ab-right"><i class="fas fa-quote-right fa-2x"></i></div>
    </div>`;
  });
  html += `</div></div></div>`;
  return html;
}

// service details content
const serviceDetails = {
  "managed-trading": `
    <div class="service-popup">
      <img src="img/service-1.jpg" class="popup-img" alt="Managed Trading">
      <h2 class="popup-title">Managed Trading</h2>
      <hr class="popup-divider">
      <p class="popup-summary">Our flagship service where we actively trade your funds with risk-managed, diversified strategies to deliver consistent growth.</p>
      <div class="popup-features">
        <h3>Key Features</h3>
        <ul>
          <li><i class="fas fa-chart-line"></i> Diversified multi-asset strategies</li>
          <li><i class="fas fa-shield-alt"></i> Capital risk management</li>
          <li><i class="fas fa-sync-alt"></i> Weekly performance updates</li>
          <li><i class="fas fa-user-shield"></i> Focus on capital preservation</li>
        </ul>
      </div>
      <div class="popup-why">
        <h3>Why Choose This Service?</h3>
        <p>Managed Trading gives you professional-grade strategies without the stress of daily trading. We handle market research, execution, and risk control so you can enjoy steady growth.</p>
      </div>
      <p class="popup-title" style="margin-top: 20px; color: var(--bs-primary); font-weight: bold;">Testimonials</p>
  ${getTestimonials("secure-transfers")}
  <div class="popup-cta" style="margin-top: -50px">
        <button class="btn btn-primary">Transfer Now</button>
      </div>
    </div>
  `,
  "risk-oversight": `
    <div class="service-popup">
      <img src="img/service-2.jpg" class="popup-img" alt="Risk Oversight">
      <h2 class="popup-title">Risk Oversight</h2>
      <hr class="popup-divider">
      <p class="popup-summary">Continuous monitoring and proactive risk management to protect your investments at all times.</p>
      <div class="popup-features">
        <h3>Key Features</h3>
        <ul>
          <li><i class="fas fa-eye"></i> 24/7 position monitoring</li>
          <li><i class="fas fa-lock"></i> Automated risk controls</li>
          <li><i class="fas fa-project-diagram"></i> Diversification and hedging</li>
          <li><i class="fas fa-balance-scale"></i> Independent risk reviews</li>
        </ul>
      </div>
      <p class="popup-title" style="margin-top: 20px; color: var(--bs-primary); font-weight: bold;">Testimonials</p>
  ${getTestimonials("secure-transfers")}
  <div class="popup-cta" style="margin-top: -50px">
        <button class="btn btn-primary">Transfer Now</button>
      </div>
    </div>
  `,
  "performance-reporting": `
    <div class="service-popup">
      <img src="img/service-3.jpg" class="popup-img" alt="Performance Reporting">
      <h2 class="popup-title">Performance Reporting</h2>
      <hr class="popup-divider">
      <p class="popup-summary">Transparent reporting ensures you always know how your capital is performing.</p>
      <div class="popup-features">
        <h3>What You Get</h3>
        <ul>
          <li><i class="fas fa-file-alt"></i> Detailed trade and profit statements</li>
          <li><i class="fas fa-receipt"></i> Clear fee breakdown</li>
          <li><i class="fas fa-chart-pie"></i> Growth charts and analytics</li>
          <li><i class="fas fa-calendar-alt"></i> Monthly and quarterly reports</li>
        </ul>
      </div>
      <p class="popup-title" style="margin-top: 20px; color: var(--bs-primary); font-weight: bold;">Testimonials</p>
  ${getTestimonials("secure-transfers")}
  <div class="popup-cta" style="margin-top: -50px">
        <button class="btn btn-primary">Transfer Now</button>
      </div>
    </div>
  `,
  "secure-transfers": `
    <div class="service-popup">
      <img src="img/service-4.jpg" class="popup-img" alt="Secure Transfers">
      <h2 class="popup-title">Secure Transfers</h2>
      <hr class="popup-divider">
      <p class="popup-summary">Safe and reliable deposit and withdrawal options backed by custody safeguards.</p>
      <div class="popup-features">
        <h3>Security Assurances</h3>
        <ul>
          <li><i class="fas fa-university"></i> Multiple funding methods</li>
          <li><i class="fas fa-shield-virus"></i> Encrypted transactions</li>
          <li><i class="fas fa-bolt"></i> Fast withdrawal processing</li>
          <li><i class="fas fa-wallet"></i> Cold storage custody</li>
        </ul>
      </div>
      <p class="popup-title" style="margin-top: 20px; color: var(--bs-primary); font-weight: bold;">Testimonials</p>
  ${getTestimonials("secure-transfers")}
  <div class="popup-cta" style="margin-top: -50px">
        <button class="btn btn-primary">Transfer Now</button>
      </div>
    </div>
  `,
  "custom-strategies": `
    <div class="service-popup">
      <img src="img/service-5.jpg" class="popup-img" alt="Custom Strategies">
      <h2 class="popup-title">Custom Strategies</h2>
      <hr class="popup-divider">
      <p class="popup-summary">Tailored trading strategies designed around your goals and risk tolerance.</p>
      <div class="popup-features">
        <h3>Customization Options</h3>
        <ul>
          <li><i class="fas fa-sliders-h"></i> Conservative, balanced, or aggressive approaches</li>
          <li><i class="fas fa-clock"></i> Flexible time horizons</li>
          <li><i class="fas fa-user-cog"></i> Personalized allocations</li>
          <li><i class="fas fa-bullseye"></i> Adjustable profit objectives</li>
        </ul>
      </div>
      <p class="popup-title" style="margin-top: 20px; color: var(--bs-primary); font-weight: bold;">Testimonials</p>
  ${getTestimonials("secure-transfers")}
  <div class="popup-cta" style="margin-top: -50px">
        <button class="btn btn-primary">Transfer Now</button>
      </div>
    </div>
  `,
  "client-support": `
    <div class="service-popup">
      <img src="img/service-6.jpg" class="popup-img" alt="Client Support">
      <h2 class="popup-title">Client Support</h2>
      <hr class="popup-divider">
      <p class="popup-summary">Dedicated 24/7 support to assist with onboarding, reporting, and withdrawals.</p>
      <div class="popup-features">
        <h3>Our Promise</h3>
        <ul>
          <li><i class="fas fa-headset"></i> 24/7 helpdesk</li>
          <li><i class="fas fa-user-plus"></i> Guided onboarding</li>
          <li><i class="fas fa-file-invoice"></i> Report assistance</li>
          <li><i class="fas fa-user-tie"></i> Account managers for VIPs</li>
        </ul>
      </div>
      <p class="popup-title" style="margin-top: 20px; color: var(--bs-primary); font-weight: bold;">Testimonials</p>
  ${getTestimonials("secure-transfers")}
  <div class="popup-cta" style="margin-top: -50px">
        <button class="btn btn-primary">Transfer Now</button>
      </div>
    </div>
  `
};

// ⬇️ fix: always re-init owl carousel
function initTestimonialCarousel() {
  if (typeof $ !== "undefined" && $(".testimonial-carousel").length) {
    $(".testimonial-carousel").each(function() {
      var $carousel = $(this);
      // Save original HTML (only .testimonial-item children)
      var $items = $carousel.find('.testimonial-item').clone();
      // Destroy if already initialized
      if ($carousel.hasClass("owl-loaded")) {
        $carousel.trigger('destroy.owl.carousel');
      }
      // Replace with clean markup
      $carousel.replaceWith(function() {
        var $new = $('<div class="testimonial-carousel owl-carousel"></div>');
        $new.append($items);
        return $new;
      });
    });
    // Now re-init all testimonial-carousel (should be clean)
    setTimeout(function() {
      $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 25,
        dots: true,
        loop: true,
        nav: true,
        navText: [
          '<i class="fas fa-angle-left"></i>',
          '<i class="fas fa-angle-right"></i>'
        ],
        responsive: {
          0: { items: 1 },
          768: { items: 1 },
          992: { items: 2 },
          1200: { items: 2 }
        }
      });
    }, 0);
  }
}

// open popup
function openPopup(content) {
  popupBody.innerHTML = content;
  popup.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  animatePopupContent();

  // init slider after DOM injection
  setTimeout(initTestimonialCarousel, 100);
}

// close popup
function closePopup() {
  popup.style.display = 'none';
  document.body.style.overflow = '';

  const url = new URL(window.location);
  url.searchParams.delete('popup');
  window.history.replaceState({}, '', url);

  if (location.hash) {
    const id = location.hash.replace('#', '').trim();
    if (id && typeof window.scrollToServiceById === 'function') {
      window.scrollToServiceById(id);
    }
  }
}

// attach click listeners
document.querySelectorAll('.service-item .btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    let key = btn.dataset.service;
    if (!key && btn.getAttribute('href')) {
      const href = btn.getAttribute('href');
      const match = href.match(/#([a-z-]+)/);
      if (match) key = match[1];
    }
    if (serviceDetails[key]) {
      openPopup(serviceDetails[key]);
    }
  });
});

closeBtn.addEventListener('click', closePopup);
popup.addEventListener('click', e => {
  if (e.target === popup) closePopup();
});

// auto-open popup from URL param
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const popupKey = params.get('popup');
  if (popupKey && serviceDetails[popupKey]) {
    openPopup(serviceDetails[popupKey]);
  }
});
