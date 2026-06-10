/**
 * FittPro Health Club - Main Frontend JavaScript Controller
 * Dynamically binds DOM layouts, pulls local DB states, and runs sliders/modals.
 */

document.addEventListener('DOMContentLoaded', () => {

  const contact = window.cms.get('contact');
  const seo = window.cms.get('seo');

  // Set page meta title/description dynamically if on homepage
  if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/')) {
    document.title = seo.title;
  }

  /* ==========================================
     DYNAMIC LAYOUT GENERATION (Header & Footer)
     ========================================== */
  const headerPlaceholder = document.getElementById('header-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = `
      <header class="header" id="header">
        <div class="container">
          <a href="index.html" class="logo-container">
            <img src="assets/images/logo.png" alt="FittPro Health Club Logo" class="logo-img" id="nav-logo">
            <span class="logo-text">FittPro</span>
          </a>

          <!-- Navigation Links -->
          <nav class="nav-menu" id="nav-menu">
            <a href="index.html" class="nav-link ${currentPage === 'index.html' ? 'active' : ''}">Home</a>
            <a href="about.html" class="nav-link ${currentPage === 'about.html' ? 'active' : ''}">About</a>
            <a href="services.html" class="nav-link ${currentPage === 'services.html' ? 'active' : ''}">Services</a>
            <a href="pricing.html" class="nav-link ${currentPage === 'pricing.html' ? 'active' : ''}">Memberships</a>
            <a href="videos.html" class="nav-link ${currentPage === 'videos.html' ? 'active' : ''}">Videos</a>
            <a href="gallery.html" class="nav-link ${currentPage === 'gallery.html' ? 'active' : ''}">Gallery</a>
            <a href="blog.html" class="nav-link ${currentPage === 'blog.html' ? 'active' : ''}">Blog</a>
            <a href="contact.html" class="nav-link ${currentPage === 'contact.html' ? 'active' : ''}">Contact</a>
          </nav>

          <div class="header-cta">
            <a href="contact.html" class="btn btn-secondary">Free Trial</a>
            <a href="pricing.html" class="btn btn-primary">Join Now</a>
          </div>

          <div class="hamburger" id="hamburger-btn">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </header>
    `;
  }

  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="logo-container" style="margin-bottom: 16px; display: inline-flex;">
                <img src="assets/images/logo.png" alt="FittPro Logo" class="logo-img">
                <span class="logo-text">FittPro</span>
              </a>
              <p>Transform Your Body. Transform Your Life. Bettiah's premium wellness and fitness center equipped with top-tier infrastructure and elite coaches.</p>
              <div class="footer-socials">
                <a href="${contact.instagram}" target="_blank" rel="noopener" class="social-icon-btn" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
                <a href="https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}" target="_blank" rel="noopener" class="social-icon-btn" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>
                <a href="contact.html" class="social-icon-btn" aria-label="Contact"><i class="fa-solid fa-envelope"></i></a>
              </div>
            </div>

            <div class="footer-col">
              <h3>Quick Links</h3>
              <ul class="footer-links">
                <li><a href="index.html"><i class="fa-solid fa-chevron-right"></i> Home</a></li>
                <li><a href="about.html"><i class="fa-solid fa-chevron-right"></i> About Us</a></li>
                <li><a href="services.html"><i class="fa-solid fa-chevron-right"></i> Services</a></li>
                <li><a href="pricing.html"><i class="fa-solid fa-chevron-right"></i> Memberships</a></li>
                <li><a href="blog.html"><i class="fa-solid fa-chevron-right"></i> Fitness Blog</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>Our Programs</h3>
              <ul class="footer-links">
                <li><a href="services.html"><i class="fa-solid fa-chevron-right"></i> Weight Training</a></li>
                <li><a href="services.html"><i class="fa-solid fa-chevron-right"></i> CrossFit Fitness</a></li>
                <li><a href="services.html"><i class="fa-solid fa-chevron-right"></i> HIIT Conditioning</a></li>
                <li><a href="services.html"><i class="fa-solid fa-chevron-right"></i> Aerobics &amp; Zumba</a></li>
                <li><a href="services.html"><i class="fa-solid fa-chevron-right"></i> Personal Training</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h3>Get In Touch</h3>
              <p><i class="fa-solid fa-location-dot"></i> ${contact.address}</p>
              <p><i class="fa-solid fa-phone"></i> ${contact.phone}</p>
              <p><i class="fa-solid fa-envelope"></i> info@fittprohealthclub.com</p>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; 2026 FittPro Health Club. All Rights Reserved.</p>
            <div class="footer-legal-links">
              <a href="admin.html" target="_blank" style="color: var(--accent-blue); font-weight: bold;"><i class="fa-solid fa-lock"></i> Admin CMS Portal</a>
            </div>
          </div>
        </div>
      </footer>

      <!-- Floating widgets -->
      <a href="https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}?text=Hi%20FittPro,%20I'd%20like%20to%20learn%20more%20about%20memberships." 
         target="_blank" 
         rel="noopener" 
         class="whatsapp-float" 
         aria-label="WhatsApp">
        <i class="fa-brands fa-whatsapp"></i>
      </a>

      <div class="scroll-top-btn" id="scroll-top-btn" aria-label="Scroll to top">
        <i class="fa-solid fa-chevron-up"></i>
      </div>
    `;
  }

  /* ==========================================
     GLOBAL COMPONENT BINDINGS
     ========================================== */
  const header = document.getElementById('header');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const scrollTopBtn = document.getElementById('scroll-top-btn');

  // Sticky header and scroll top visibility
  const handleScrollEffects = () => {
    const scrollY = window.scrollY;
    if (header) {
      if (scrollY > 50) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }
    if (scrollTopBtn) {
      if (scrollY > 500) scrollTopBtn.classList.add('active');
      else scrollTopBtn.classList.remove('active');
    }
  };

  window.addEventListener('scroll', handleScrollEffects, { passive: true });
  handleScrollEffects();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Mobile menu hamburger
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
      document.body.classList.toggle('overflow-hidden');
    });
  }

  // Scroll reveal Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { root: null, threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));


  /* ==========================================
     HYDRATOR: HOMEPAGE (index.html)
     ========================================== */
  if (document.getElementById('hero')) {
    
    // 1. Stats Counter
    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;
    
    const animateCounter = (el) => {
      const target = parseFloat(el.getAttribute('data-target'));
      const isFloat = target % 1 !== 0;
      const duration = 2000;
      const frames = 60;
      const increment = target / frames;
      let current = 0;
      let frame = 0;

      const update = () => {
        frame++;
        current += increment;
        if (frame >= frames) {
          el.textContent = isFloat ? target.toFixed(1) : Math.round(target) + (target >= 10 ? '+' : '');
        } else {
          el.textContent = isFloat ? current.toFixed(1) : Math.round(current) + (target >= 10 ? '+' : '');
          requestAnimationFrame(update);
        }
      };
      requestAnimationFrame(update);
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          statNumbers.forEach(n => animateCounter(n));
          countersAnimated = true;
          observer.unobserve(entry.target);
        }
      });
    }, { root: null, threshold: 0.5 });

    statsObserver.observe(document.getElementById('hero'));

    // 2. Before/After range slider
    const comparisonSlider = document.getElementById('comparison-slider-input');
    const comparisonAfterBox = document.getElementById('comparison-after-box');
    const comparisonHandle = document.getElementById('comparison-handle-bar');

    if (comparisonSlider) {
      comparisonSlider.addEventListener('input', (e) => {
        const val = e.target.value;
        comparisonAfterBox.style.width = `${val}%`;
        comparisonHandle.style.left = `${val}%`;
      });
    }

    // 3. Render 4 Main Services Previews
    const featuredServicesGrid = document.getElementById('featured-services-grid');
    if (featuredServicesGrid) {
      const servicesArray = [
        { title: "Weight Training", icon: "fa-dumbbell", desc: "Build density and power with Being Strong selectorized and free-weight lines." },
        { title: "Personal Training", icon: "fa-user-tie", desc: "1-on-1 private splits designed for rapid transformations." },
        { title: "CrossFit", icon: "fa-cubes", desc: "High-intensity functional sets to boost dynamic strength." },
        { title: "HIIT Workouts", icon: "fa-fire", desc: "Cardio-intensive intervals that melt fat and spike metabolism." }
      ];
      servicesArray.forEach(srv => {
        featuredServicesGrid.innerHTML += `
          <div class="service-card glass-card">
            <div class="service-card-glow"></div>
            <div class="service-icon-box"><i class="fa-solid ${srv.icon}"></i></div>
            <h3 class="service-title">${srv.title}</h3>
            <p class="service-desc">${srv.desc}</p>
          </div>
        `;
      });
    }

    // 4. Render Pricing Cards from Database
    const pricingGrid = document.getElementById('pricing-plans-grid');
    if (pricingGrid) {
      const plans = window.cms.get('plans');
      pricingGrid.innerHTML = '';
      plans.forEach(plan => {
        pricingGrid.innerHTML += `
          <div class="pricing-card glass-card ${plan.isFeatured ? 'featured' : ''}">
            ${plan.isFeatured ? '<span class="badge badge-yellow pricing-badge"><i class="fa-solid fa-crown"></i> Recommended</span>' : ''}
            <div class="pricing-header">
              <p class="plan-name">${plan.name}</p>
              <div class="plan-price">
                <span class="currency">&#8377;</span>
                <span class="amount">${plan.price}</span>
                <span class="period">/ ${plan.period}</span>
              </div>
            </div>
            <ul class="plan-features">
              ${plan.features.map(f => `
                <li class="${f.included ? 'included' : 'excluded'}">
                  <i class="fa-solid ${f.included ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
                  <span>${f.text}</span>
                </li>
              `).join('')}
            </ul>
            <div style="display:flex; flex-direction:column; gap:12px; margin-top:20px;">
              <a href="contact.html" class="btn ${plan.isFeatured ? 'btn-yellow' : 'btn-secondary'}">Select Plan</a>
              <a href="https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}?text=Hi%20FittPro,%20I'm%20interested%20in%20the%20${plan.name}." target="_blank" class="btn btn-secondary" style="border-color: #25D366; color: #25D366; font-size: 0.85rem; padding: 10px;"><i class="fa-brands fa-whatsapp"></i> Chat Inquiry</a>
            </div>
          </div>
        `;
      });
    }

    // 5. Render Testimonials Carousel
    const testimonialsTrack = document.getElementById('testimonials-track');
    if (testimonialsTrack) {
      const testimonials = window.cms.get('testimonials');
      testimonialsTrack.innerHTML = '';
      testimonials.forEach((t, idx) => {
        testimonialsTrack.innerHTML += `
          <div class="testimonial-slide glass-card">
            <div class="testimonial-rating">
              ${'<i class="fa-solid fa-star"></i>'.repeat(Math.floor(t.rating))}
              ${t.rating % 1 !== 0 ? '<i class="fa-solid fa-star-half-stroke"></i>' : ''}
            </div>
            <p class="testimonial-text">"${t.text}"</p>
            <div class="testimonial-profile">
              <div class="testimonial-avatar-box">
                <div class="testimonial-avatar" style="background-color: ${idx % 2 === 0 ? 'var(--accent-blue-deep)' : 'var(--accent-yellow)'}; color: ${idx % 2 === 0 ? 'white' : 'black'}; display: flex; align-items: center; justify-content: center; font-weight: 700; height: 100%;">${t.name[0]}</div>
              </div>
              <div class="testimonial-meta">
                <h4>${t.name}</h4>
                <p>${t.member_time}</p>
              </div>
            </div>
          </div>
        `;
      });

      // Simple active dot scroll logic
      const dots = document.querySelectorAll('.slider-dot');
      dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
          dots.forEach(d => d.classList.remove('active'));
          dot.classList.add('active');
          const slidePercent = window.innerWidth <= 768 ? index * 100 : index * 33.333;
          testimonialsTrack.style.transform = `translateX(-${slidePercent}%)`;
        });
      });
    }

    // 6. Render 3 Latest Blogs
    const latestBlogsGrid = document.getElementById('latest-blogs-grid');
    if (latestBlogsGrid) {
      const posts = window.cms.get('blog_posts').slice(0, 3);
      latestBlogsGrid.innerHTML = '';
      posts.forEach(post => {
        latestBlogsGrid.innerHTML += `
          <div class="service-card glass-card" style="padding:0;">
            <img src="${post.image}" alt="${post.title}" style="width:100%; height:200px; object-fit:cover; border-radius:var(--radius-md) var(--radius-md) 0 0;">
            <div style="padding: 24px;">
              <span class="badge" style="margin-bottom:12px;">${post.category}</span>
              <h3 class="service-title" style="font-size:1.2rem; margin-bottom:8px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${post.title}</h3>
              <p class="service-desc" style="font-size:0.85rem; margin-bottom:16px;">${post.excerpt}</p>
              <a href="blog.html?id=${post.id}" class="btn btn-secondary" style="padding: 10px 18px; font-size: 0.8rem;">Read More</a>
            </div>
          </div>
        `;
      });
    }
  }

  /* ==========================================
     HYDRATOR: ABOUT US PAGE (about.html)
     ========================================== */
  const trainersGrid = document.getElementById('trainers-grid');
  if (trainersGrid) {
    const trainers = window.cms.get('trainers');
    trainersGrid.innerHTML = '';
    trainers.forEach(tr => {
      trainersGrid.innerHTML += `
        <div class="service-card glass-card" style="padding:0; text-align:center;">
          <img src="${tr.image}" alt="${tr.name}" style="width:100%; height:280px; object-fit:cover; border-radius:var(--radius-md) var(--radius-md) 0 0;">
          <div style="padding:24px;">
            <h3 class="service-title" style="margin-bottom:4px;">${tr.name}</h3>
            <p style="color:var(--accent-blue); font-weight:700; font-size:0.85rem; text-transform:uppercase; margin-bottom:12px;">${tr.role}</p>
            <p class="service-desc" style="font-size:0.85rem;">${tr.bio}</p>
          </div>
        </div>
      `;
    });
  }

  /* ==========================================
     HYDRATOR: SERVICES PAGE (services.html)
     ========================================== */
  const servicesGridDetailed = document.getElementById('services-grid-detailed');
  if (servicesGridDetailed) {
    const services = [
      { name: "Weight Training", icon: "fa-dumbbell", level: "All Levels", difficulty: 4.5, desc: "Selectorized Being Strong machines and free weights to trigger strength adaptations." },
      { name: "Personal Training", icon: "fa-user-tie", level: "Customized", difficulty: 5, desc: "1-on-1 private metrics tracking and macro consulting." },
      { name: "CrossFit", icon: "fa-cubes", level: "Intermediate", difficulty: 5, desc: "Power barbell cycles and gymnastics loops on functional turf." },
      { name: "HIIT Workouts", icon: "fa-fire", level: "All Levels", difficulty: 4.5, desc: "Spikes cardiovascular VO2 max outputs with short tabata rests." },
      { name: "Aerobics", icon: "fa-heartbeat", level: "Beginner", difficulty: 3, desc: "Rhythmic cardiovascular sets designed for stamina and coordinate agility." },
      { name: "Kickboxing", icon: "fa-hand-fist", level: "Intermediate", difficulty: 4, desc: "Combines striker defense splits with core rotation burns." },
      { name: "Zumba", icon: "fa-music", level: "Beginner", difficulty: 3, desc: "Latin dance music choreographies built to sweat and smile." },
      { name: "Dance Fitness", icon: "fa-radio", level: "Beginner", difficulty: 3, desc: "Agile modern dancing splits for aerobic fat loss." },
      { name: "Yoga Classes", icon: "fa-spa", level: "All Levels", difficulty: 3.5, desc: "Core static flexes, breath controls, and myofascial recovery." },
      { name: "Cycling", icon: "fa-bicycle", level: "Intermediate", difficulty: 4, desc: "Indoor spin bikes simulating hill climbing sprints." },
      { name: "Nutrition Consulting", icon: "fa-apple-whole", level: "Customized", difficulty: 1, desc: "Macro calculations and custom caloric menus from coaches." },
      { name: "Private Coaching", icon: "fa-crown", level: "Elite", difficulty: 5, desc: "Focused competition preps or rehabilitation splits." }
    ];

    servicesGridDetailed.innerHTML = '';
    services.forEach(srv => {
      servicesGridDetailed.innerHTML += `
        <div class="service-card glass-card">
          <div class="service-card-glow"></div>
          <div class="service-icon-box"><i class="fa-solid ${srv.icon}"></i></div>
          <h3 class="service-title">${srv.name}</h3>
          <p style="font-size:0.8rem; color:var(--text-muted); font-weight:700; text-transform:uppercase; margin-bottom:12px;">
            Target: <span style="color:var(--accent-blue);">${srv.level}</span>
          </p>
          <p class="service-desc" style="margin-bottom:20px;">${srv.desc}</p>
          <a href="contact.html?interest=${encodeURIComponent(srv.name)}" class="btn btn-secondary" style="font-size:0.8rem; padding:10px 20px;">Claim Free Trial Session</a>
        </div>
      `;
    });
  }

  /* ==========================================
     HYDRATOR: MEMBERSHIPS PAGE (pricing.html)
     ========================================== */
  const pricingPageGrid = document.getElementById('pricing-page-grid');
  const pricingComparisonRows = document.getElementById('pricing-comparison-rows');

  if (pricingPageGrid) {
    const plans = window.cms.get('plans');
    pricingPageGrid.innerHTML = '';
    plans.forEach(plan => {
      pricingPageGrid.innerHTML += `
        <div class="pricing-card glass-card ${plan.isFeatured ? 'featured' : ''}">
          ${plan.isFeatured ? '<span class="badge badge-yellow pricing-badge"><i class="fa-solid fa-crown"></i> Recommended</span>' : ''}
          <div class="pricing-header">
            <p class="plan-name">${plan.name}</p>
            <div class="plan-price">
              <span class="currency">&#8377;</span>
              <span class="amount">${plan.price}</span>
              <span class="period">/ ${plan.period}</span>
            </div>
          </div>
          <ul class="plan-features">
            ${plan.features.map(f => `
              <li class="${f.included ? 'included' : 'excluded'}">
                <i class="fa-solid ${f.included ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
                <span>${f.text}</span>
              </li>
            `).join('')}
          </ul>
          <div style="display:flex; flex-direction:column; gap:12px; margin-top:20px;">
            <a href="contact.html?plan=${plan.id}" class="btn ${plan.isFeatured ? 'btn-yellow' : 'btn-secondary'}">Enroll Now</a>
            <a href="https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}?text=Hi%20FittPro,%20I'm%20interested%20in%20the%20${plan.name}." target="_blank" class="btn btn-secondary" style="border-color:#25D366; color:#25D366; font-size:0.85rem; padding:10px;"><i class="fa-brands fa-whatsapp"></i> Chat Inquiry</a>
          </div>
        </div>
      `;
    });

    if (pricingComparisonRows) {
      const rowData = [
        { benefit: "Access To Gym Floor", basic: "Off-Peak Hours", standard: "Unlimited Hours", premium: "24/7 Priority" },
        { benefit: "Locker & Shower Access", basic: "<i class='fa-solid fa-circle-check' style='color:var(--accent-blue);'></i>", standard: "<i class='fa-solid fa-circle-check' style='color:var(--accent-blue);'></i>", premium: "<i class='fa-solid fa-circle-check' style='color:var(--accent-blue);'></i>" },
        { benefit: "Group Aerobics/Zumba", basic: "<i class='fa-solid fa-circle-xmark' style='color:var(--text-muted);'></i>", standard: "Unlimited access", premium: "Priority Access" },
        { benefit: "Custom Diet Charts", basic: "<i class='fa-solid fa-circle-xmark' style='color:var(--text-muted);'></i>", standard: "Monthly adjustment", premium: "Weekly Audit Sync" },
        { benefit: "1-on-1 Trainer Coach", basic: "<i class='fa-solid fa-circle-xmark' style='color:var(--text-muted);'></i>", standard: "<i class='fa-solid fa-circle-xmark' style='color:var(--text-muted);'></i>", premium: "1 Session / Week" },
        { benefit: "VIP Support Lines", basic: "<i class='fa-solid fa-circle-xmark' style='color:var(--text-muted);'></i>", standard: "<i class='fa-solid fa-circle-xmark' style='color:var(--text-muted);'></i>", premium: "Dedicated Direct Call" }
      ];

      pricingComparisonRows.innerHTML = '';
      rowData.forEach(row => {
        pricingComparisonRows.innerHTML += `
          <tr style="border-bottom:1px solid rgba(255,255,255,0.03);">
            <td style="padding:20px; font-weight:600;">${row.benefit}</td>
            <td style="padding:20px; text-align:center; color:var(--text-gray);">${row.basic}</td>
            <td style="padding:20px; text-align:center; font-weight:700; color:var(--accent-blue);">${row.premium}</td>
            <td style="padding:20px; text-align:center; color:var(--text-gray);">${row.standard}</td>
          </tr>
        `;
      });
    }
  }

  /* ==========================================
     HYDRATOR: PHOTO GALLERY (gallery.html)
     ========================================== */
  const galleryMasonry = document.getElementById('gallery-masonry');
  if (galleryMasonry) {
    const galleryItems = [
      { src: "assets/images/gym-floor-active.png", cat: "interior", title: "Active Gym Floor", desc: "Warm lighting workout floor" },
      { src: "assets/images/strength-zone-vertical.png", cat: "equipment", title: "Heavy Weight Racks", desc: "Being Strong loading racks" },
      { src: "assets/images/member-pose.jpg", cat: "workout", title: "Contest Prep Pose", desc: "Back double-bicep flex" },
      { src: "assets/images/member-collage.jpg", cat: "workout", title: "Posing collage details", desc: "Abs and condition checks" },
      { src: "assets/images/treadmills.jpg", cat: "cardio", title: "Cardio Zone", desc: "Console display treadmills" },
      { src: "assets/images/gym-floor.png", cat: "interior", title: "Strength Floor", desc: "Spacious empty workout floor" }
    ];

    galleryMasonry.innerHTML = '';
    galleryItems.forEach(item => {
      galleryMasonry.innerHTML += `
        <div class="gallery-item" data-category="${item.cat}">
          <img src="${item.src}" alt="${item.title}" class="gallery-img">
          <div class="gallery-overlay">
            <div class="gallery-overlay-icon"><i class="fa-solid fa-expand"></i></div>
            <h3>${item.title}</h3>
            <p>${item.desc}</p>
          </div>
        </div>
      `;
    });

    // Filtering & Lightbox logics (adapted from SPA main.js)
    const filterBtns = document.querySelectorAll('#gallery-page-filters .filter-btn');
    const cards = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterVal = btn.getAttribute('data-filter');

        cards.forEach(card => {
          const cat = card.getAttribute('data-category');
          if (filterVal === 'all' || cat === filterVal) card.classList.remove('hide');
          else card.classList.add('hide');
        });
      });
    });

    // Lightbox modal binding
    const lightbox = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-main-img');
    const lightboxCaption = document.getElementById('lightbox-main-caption');
    const lightboxCategory = document.getElementById('lightbox-main-category');
    const lightboxClose = document.getElementById('lightbox-close-btn');

    cards.forEach(card => {
      card.addEventListener('click', () => {
        const img = card.querySelector('.gallery-img');
        const caption = card.querySelector('h3').textContent;
        const category = card.querySelector('p').textContent;

        lightboxImg.src = img.src;
        lightboxCaption.textContent = caption;
        lightboxCategory.textContent = category;
        lightbox.classList.add('active');
        document.body.classList.add('overflow-hidden');
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
      });
    }
  }

  /* ==========================================
     HYDRATOR: VIDEO HUB PAGE (videos.html)
     ========================================== */
  const videoGalleryGrid = document.getElementById('video-gallery-grid');
  const videoSearchInput = document.getElementById('video-search-input');
  const videoCategorySelect = document.getElementById('video-category-select');
  const videoSortSelect = document.getElementById('video-sort-select');
  const videoPaginationBar = document.getElementById('video-pagination-bar');

  if (videoGalleryGrid) {
    const videosList = window.cms.get('videos');
    let filteredVideos = [...videosList];
    let currentPageIdx = 1;
    const itemsPerPage = 6;

    const renderVideos = () => {
      videoGalleryGrid.innerHTML = '';
      
      const startIdx = (currentPageIdx - 1) * itemsPerPage;
      const endIdx = startIdx + itemsPerPage;
      const paginatedVideos = filteredVideos.slice(startIdx, endIdx);

      if (paginatedVideos.length === 0) {
        videoGalleryGrid.innerHTML = `<p style="grid-column: span 3; text-align: center; color: var(--text-muted); padding: 40px;">No videos found matching your query.</p>`;
        videoPaginationBar.innerHTML = '';
        return;
      }

      paginatedVideos.forEach(vid => {
        videoGalleryGrid.innerHTML += `
          <div class="reel-card glass-card" data-video-url="${vid.url}" data-member="${vid.member}" data-category="${vid.category}">
            <div class="reel-poster" style="background-image: url('${vid.poster}');"></div>
            <div class="reel-overlay">
              <div class="reel-play-btn"><i class="fa-solid fa-play"></i></div>
              <div class="reel-meta">
                <h4>${vid.title}</h4>
                <p>${vid.member} &bull; ${vid.category}</p>
              </div>
            </div>
          </div>
        `;
      });

      // Bind click triggers for lightbox video
      const vLightbox = document.getElementById('video-lightbox');
      const vLightboxClose = document.getElementById('video-lightbox-close');
      const lVideo = document.getElementById('lightbox-video');
      const lCaption = document.getElementById('video-lightbox-caption');
      const lCategory = document.getElementById('video-lightbox-category');

      document.querySelectorAll('.reel-card').forEach(card => {
        card.addEventListener('click', () => {
          const url = card.getAttribute('data-video-url');
          const member = card.getAttribute('data-member');
          const category = card.getAttribute('data-category');

          lVideo.src = url;
          lCaption.textContent = member;
          lCategory.textContent = category;
          vLightbox.classList.add('active');
          document.body.classList.add('overflow-hidden');
          lVideo.play().catch(err => console.log(err));
        });
      });

      if (vLightboxClose) {
        vLightboxClose.addEventListener('click', () => {
          lVideo.pause();
          lVideo.src = '';
          vLightbox.classList.remove('active');
          document.body.classList.remove('overflow-hidden');
        });
      }

      renderPaginationControls();
    };

    const renderPaginationControls = () => {
      videoPaginationBar.innerHTML = '';
      const totalPages = Math.ceil(filteredVideos.length / itemsPerPage);
      if (totalPages <= 1) return;

      for (let i = 1; i <= totalPages; i++) {
        videoPaginationBar.innerHTML += `
          <div class="slider-dot ${i === currentPageIdx ? 'active' : ''}" data-page="${i}"></div>
        `;
      }

      document.querySelectorAll('#video-pagination-bar .slider-dot').forEach(dot => {
        dot.addEventListener('click', () => {
          currentPageIdx = parseInt(dot.getAttribute('data-page'));
          renderVideos();
          videoGalleryGrid.scrollIntoView({ behavior: 'smooth' });
        });
      });
    };

    const filterAndSortVideos = () => {
      const search = videoSearchInput.value.toLowerCase().trim();
      const cat = videoCategorySelect.value;
      const sort = videoSortSelect.value;

      // Filter
      filteredVideos = videosList.filter(vid => {
        const matchesSearch = vid.title.toLowerCase().includes(search) || vid.member.toLowerCase().includes(search);
        const matchesCat = cat === 'all' || vid.category === cat;
        return matchesSearch && matchesCat;
      });

      // Sort
      if (sort === 'newest') {
        filteredVideos.sort((a,b) => new Date(b.date) - new Date(a.date));
      } else if (sort === 'views') {
        filteredVideos.sort((a,b) => b.views - a.views);
      } else if (sort === 'alphabetical') {
        filteredVideos.sort((a,b) => a.title.localeCompare(b.title));
      }

      currentPageIdx = 1; // Reset to page 1 on filter
      renderVideos();
    };

    videoSearchInput.addEventListener('input', filterAndSortVideos);
    videoCategorySelect.addEventListener('change', filterAndSortVideos);
    videoSortSelect.addEventListener('change', filterAndSortVideos);

    // Initial render
    filterAndSortVideos();
  }

  /* ==========================================
     HYDRATOR: SEO FITNESS BLOG (blog.html)
     ========================================== */
  const blogFeaturedArea = document.getElementById('blog-featured-area');
  const blogArticlesGrid = document.getElementById('blog-articles-grid');
  const blogSearchInput = document.getElementById('blog-search-input');
  const blogCategorySelect = document.getElementById('blog-category-select');

  if (blogArticlesGrid) {
    const articlesList = window.cms.get('blog_posts');
    let filteredArticles = [...articlesList];

    const renderBlog = () => {
      blogArticlesGrid.innerHTML = '';
      
      if (filteredArticles.length === 0) {
        blogFeaturedArea.innerHTML = '';
        blogArticlesGrid.innerHTML = `<p style="grid-column: span 3; text-align: center; color: var(--text-muted); padding: 40px;">No articles found matching your query.</p>`;
        return;
      }

      // 1. Featured Article (First item, if filters are not active)
      const isSearchOrFilterActive = blogSearchInput.value.trim() !== '' || blogCategorySelect.value !== 'all';
      let gridArticles = [...filteredArticles];

      if (!isSearchOrFilterActive && blogFeaturedArea) {
        const featured = filteredArticles[0];
        gridArticles = filteredArticles.slice(1);

        blogFeaturedArea.innerHTML = `
          <div class="glass-card" style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 40px; padding: 0; overflow: hidden; cursor:pointer;" id="featured-article-card" data-id="${featured.id}">
            <div style="background: url('${featured.image}') center/cover; min-height: 350px;"></div>
            <div style="padding: 48px; display: flex; flex-direction: column; justify-content: center;">
              <span class="badge" style="width: max-content; margin-bottom: 20px;"><i class="fa-solid fa-crown"></i> Featured Post</span>
              <h2 style="font-size: 1.8rem; text-transform: uppercase; line-height: 1.2; margin-bottom: 16px;">${featured.title}</h2>
              <p style="color: var(--text-gray); margin-bottom: 24px; font-size: 0.95rem;">${featured.excerpt}</p>
              <div style="display: flex; gap: 24px; font-size: 0.8rem; color: var(--text-muted);">
                <span><i class="fa-solid fa-user" style="color:var(--accent-blue); margin-right:6px;"></i> ${featured.author}</span>
                <span><i class="fa-solid fa-calendar" style="color:var(--accent-blue); margin-right:6px;"></i> ${featured.date}</span>
              </div>
            </div>
          </div>
        `;
        
        document.getElementById('featured-article-card').addEventListener('click', () => {
          openArticleReader(featured.id);
        });
      } else if (blogFeaturedArea) {
        blogFeaturedArea.innerHTML = '';
      }

      // 2. Main Grid
      gridArticles.forEach(post => {
        blogArticlesGrid.innerHTML += `
          <div class="service-card glass-card blog-card" style="padding:0; cursor:pointer;" data-id="${post.id}">
            <img src="${post.image}" alt="${post.title}" style="width:100%; height:200px; object-fit:cover; border-radius:var(--radius-md) var(--radius-md) 0 0;">
            <div style="padding: 24px;">
              <span class="badge" style="margin-bottom:12px;">${post.category}</span>
              <h3 class="service-title" style="font-size:1.2rem; margin-bottom:8px; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">${post.title}</h3>
              <p class="service-desc" style="font-size:0.85rem; margin-bottom:16px;">${post.excerpt}</p>
              <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: var(--text-muted); border-top:1px solid var(--border-light); padding-top:14px;">
                <span>By ${post.author}</span>
                <span>${post.date}</span>
              </div>
            </div>
          </div>
        `;
      });

      // Bind click triggers for blog reader modal
      document.querySelectorAll('.blog-card').forEach(card => {
        card.addEventListener('click', () => {
          const id = parseInt(card.getAttribute('data-id'));
          openArticleReader(id);
        });
      });
    };

    const openArticleReader = (id) => {
      const post = articlesList.find(p => p.id === id);
      const modal = document.getElementById('blog-lightbox');
      const mTitle = document.getElementById('blog-modal-title');
      const mAuthor = document.getElementById('blog-modal-author');
      const mDate = document.getElementById('blog-modal-date');
      const mCategory = document.getElementById('blog-modal-category');
      const mImg = document.getElementById('blog-modal-img');
      const mBody = document.getElementById('blog-modal-body');

      mTitle.textContent = post.title;
      mAuthor.textContent = post.author;
      mDate.textContent = post.date;
      mCategory.textContent = post.category;
      mImg.src = post.image;
      mBody.innerHTML = post.content;

      modal.classList.add('active');
      document.body.classList.add('overflow-hidden');

      const modalClose = document.getElementById('blog-lightbox-close');
      if (modalClose) {
        modalClose.onclick = () => {
          modal.classList.remove('active');
          document.body.classList.remove('overflow-hidden');
        };
      }
    };

    const filterBlogs = () => {
      const search = blogSearchInput.value.toLowerCase().trim();
      const cat = blogCategorySelect.value;

      filteredArticles = articlesList.filter(post => {
        const matchesSearch = post.title.toLowerCase().includes(search) || post.excerpt.toLowerCase().includes(search);
        const matchesCat = cat === 'all' || post.category === cat;
        return matchesSearch && matchesCat;
      });

      renderBlog();
    };

    blogSearchInput.addEventListener('input', filterBlogs);
    blogCategorySelect.addEventListener('change', filterBlogs);

    // Initial load
    renderBlog();

    // Check if deep linked from index.html (URL query ?id=...)
    const urlParams = new URLSearchParams(window.location.search);
    const linkedId = parseInt(urlParams.get('id'));
    if (linkedId) {
      openArticleReader(linkedId);
    }
  }

  /* ==========================================
     HYDRATOR: CONTACT PAGE (contact.html)
     ========================================== */
  const contactFormWrapper = document.getElementById('contact-form-wrapper');
  if (contactFormWrapper) {
    // Populate dynamic texts
    document.getElementById('contact-address-text').innerHTML = contact.address.replace(', Bettiah', ',<br>Bettiah');
    document.getElementById('contact-phone-text').textContent = contact.phone;
    document.getElementById('contact-hours-text').innerHTML = `${contact.hours_week}<br>${contact.hours_sun}`;

    document.getElementById('contact-whatsapp-link').href = `https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}?text=Hi%20FittPro,%20I'd%20like%20to%20learn%20more%20about%20your%20memberships.`;
    document.getElementById('contact-instagram-link').href = contact.instagram;
  }

  // Handle forms (reusable code from SPA main.js)
  const inquiryForm = document.getElementById('fitness-inquiry-form');
  const submitButton = document.getElementById('form-submit-btn');

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('form-name');
      const phoneInput = document.getElementById('form-phone');
      const serviceSelect = document.getElementById('form-service');

      if (nameInput.value.trim().length < 3) return;
      if (!/^[0-9]{10}$/.test(phoneInput.value.trim())) return;

      submitButton.disabled = true;
      submitButton.textContent = 'Processing...';

      // Simulation
      setTimeout(() => {
        // Create custom toast alert element dynamically
        const toast = document.createElement('div');
        toast.className = 'toast success';
        toast.innerHTML = `<i class="fa-solid fa-circle-check toast-icon"></i><span class="toast-message">Inquiry Sent! Thank you ${nameInput.value.trim()}. We will call you soon.</span>`;
        document.body.appendChild(toast);
        
        setTimeout(() => toast.classList.add('active'), 50);
        setTimeout(() => {
          toast.classList.remove('active');
          setTimeout(() => toast.remove(), 400);
        }, 4000);

        inquiryForm.reset();
        submitButton.disabled = false;
        submitButton.textContent = 'Send Inquiry Request';
      }, 1500);
    });
  }
});
