/**
 * FittPro Health Club - Admin Dashboard Scripts
 * Manages database mutations via local client-side forms.
 */

document.addEventListener('DOMContentLoaded', () => {
  const toastContainer = document.getElementById('toast-container');

  // Helper: Toast Notifications
  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = document.createElement('i');
    icon.className = type === 'success' 
      ? 'fa-solid fa-circle-check toast-icon' 
      : 'fa-solid fa-circle-exclamation toast-icon';
    const text = document.createElement('span');
    text.className = 'toast-message';
    text.textContent = message;

    toast.appendChild(icon);
    toast.appendChild(text);
    toastContainer.appendChild(toast);

    setTimeout(() => toast.classList.add('active'), 50);
    setTimeout(() => {
      toast.classList.remove('active');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  };

  /* ==========================================
     TAB TOGGLE CONTROLS
     ========================================== */
  const navButtons = document.querySelectorAll('.admin-nav-btn');
  const tabPanels = document.querySelectorAll('.admin-tab-panel');

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      navButtons.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById(`tab-${targetTab}`).classList.add('active');
      
      // Load specific tab data
      loadTabContent(targetTab);
    });
  });

  const loadTabContent = (tabName) => {
    switch(tabName) {
      case 'seo-contact': loadSEOContact(); break;
      case 'plans': loadPlans(); break;
      case 'blogs': loadBlogs(); break;
      case 'videos': loadVideos(); break;
      case 'trainers': loadTrainers(); break;
      case 'testimonials': loadTestimonials(); break;
    }
  };

  /* ==========================================
     TAB: SEO & CONTACT
     ========================================== */
  const seoForm = document.getElementById('admin-seo-contact-form');
  
  const loadSEOContact = () => {
    const seo = window.cms.get('seo');
    const contact = window.cms.get('contact');

    document.getElementById('seo-title').value = seo.title;
    document.getElementById('seo-desc').value = seo.description;
    document.getElementById('seo-keywords').value = seo.keywords;

    document.getElementById('contact-address').value = contact.address;
    document.getElementById('contact-phone').value = contact.phone;
    document.getElementById('contact-whatsapp').value = contact.whatsapp;
    document.getElementById('contact-instagram').value = contact.instagram;
    document.getElementById('contact-hours-week').value = contact.hours_week;
    document.getElementById('contact-hours-sun').value = contact.hours_sun;
  };

  seoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const seo = {
      title: document.getElementById('seo-title').value.trim(),
      description: document.getElementById('seo-desc').value.trim(),
      keywords: document.getElementById('seo-keywords').value.trim()
    };

    const contact = {
      address: document.getElementById('contact-address').value.trim(),
      phone: document.getElementById('contact-phone').value.trim(),
      whatsapp: document.getElementById('contact-whatsapp').value.trim(),
      instagram: document.getElementById('contact-instagram').value.trim(),
      hours_week: document.getElementById('contact-hours-week').value.trim(),
      hours_sun: document.getElementById('contact-hours-sun').value.trim()
    };

    window.cms.set('seo', seo);
    window.cms.set('contact', contact);

    showToast('Branding and Contact Settings saved successfully!', 'success');
  });

  /* ==========================================
     TAB: MEMBERSHIP PLANS
     ========================================== */
  const plansTableBody = document.getElementById('admin-plans-list');
  const planEditBox = document.getElementById('admin-plan-edit-box');
  const planForm = document.getElementById('admin-plan-form');
  const planCancelBtn = document.getElementById('edit-plan-cancel');

  const loadPlans = () => {
    const plans = window.cms.get('plans');
    plansTableBody.innerHTML = '';

    plans.forEach(plan => {
      const row = document.createElement('tr');
      row.style.borderBottom = '1px solid rgba(255,255,255,0.04)';
      
      row.innerHTML = `
        <td style="padding: 16px; font-weight: 600;">${plan.name}</td>
        <td style="padding: 16px;">&#8377; ${plan.price}</td>
        <td style="padding: 16px;">per ${plan.period}</td>
        <td style="padding: 16px;"><span class="badge ${plan.isFeatured ? 'badge-yellow' : ''}">${plan.isFeatured ? 'Featured' : 'Standard'}</span></td>
        <td style="padding: 16px; text-align: right;">
          <button class="btn btn-secondary edit-plan-btn" data-id="${plan.id}" style="padding: 6px 12px; font-size: 0.8rem;"><i class="fa-solid fa-pen"></i> Edit</button>
        </td>
      `;
      plansTableBody.appendChild(row);
    });

    // Edit button click
    document.querySelectorAll('.edit-plan-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const planId = btn.getAttribute('data-id');
        const plan = plans.find(p => p.id === planId);
        
        document.getElementById('edit-plan-id').value = plan.id;
        document.getElementById('edit-plan-name').value = plan.name;
        document.getElementById('edit-plan-price').value = plan.price;
        document.getElementById('edit-plan-featured').value = plan.isFeatured ? "true" : "false";
        
        planEditBox.style.display = 'block';
        planEditBox.scrollIntoView({ behavior: 'smooth' });
      });
    });
  };

  planCancelBtn.addEventListener('click', () => {
    planEditBox.style.display = 'none';
    planForm.reset();
  });

  planForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-plan-id').value;
    const name = document.getElementById('edit-plan-name').value.trim();
    const price = document.getElementById('edit-plan-price').value.trim();
    const isFeatured = document.getElementById('edit-plan-featured').value === "true";

    const plans = window.cms.get('plans');
    const planIndex = plans.findIndex(p => p.id === id);

    if (planIndex !== -1) {
      plans[planIndex].name = name;
      plans[planIndex].price = price;
      
      // If setting this one to featured, turn off featured for others
      if (isFeatured) {
        plans.forEach(p => p.isFeatured = false);
      }
      plans[planIndex].isFeatured = isFeatured;

      window.cms.set('plans', plans);
      showToast('Membership plan details updated!', 'success');
      planEditBox.style.display = 'none';
      loadPlans();
    }
  });

  /* ==========================================
     TAB: BLOG ARTICLES
     ========================================== */
  const blogsTableBody = document.getElementById('admin-blogs-list');
  const blogFormWrapper = document.getElementById('blog-form-wrapper');
  const blogForm = document.getElementById('admin-blog-form');
  const openAddBlogBtn = document.getElementById('open-add-blog-btn');
  const blogCancelBtn = document.getElementById('blog-form-cancel');
  
  const blogDropzone = document.getElementById('blog-img-dropzone');
  const blogFileInput = document.getElementById('blog-file-input');
  const blogDropzoneText = document.getElementById('blog-dropzone-text');
  const blogSelectedImgName = document.getElementById('blog-selected-img-name');

  let blogImageBase64 = '';

  const loadBlogs = () => {
    const blogs = window.cms.get('blog_posts');
    blogsTableBody.innerHTML = '';

    blogs.forEach(post => {
      const row = document.createElement('tr');
      row.style.borderBottom = '1px solid rgba(255,255,255,0.04)';
      
      row.innerHTML = `
        <td style="padding: 16px; font-weight: 600; max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${post.title}</td>
        <td style="padding: 16px;">${post.category}</td>
        <td style="padding: 16px;">${post.author}</td>
        <td style="padding: 16px;">${post.date}</td>
        <td style="padding: 16px; text-align: right; display: flex; gap: 8px; justify-content: flex-end;">
          <button class="btn btn-secondary edit-blog-btn" data-id="${post.id}" style="padding: 6px 12px; font-size: 0.8rem;"><i class="fa-solid fa-pen"></i> Edit</button>
          <button class="btn btn-secondary delete-blog-btn" data-id="${post.id}" style="padding: 6px 12px; font-size: 0.8rem; border-color: #dc2743; color: #dc2743;"><i class="fa-solid fa-trash"></i> Delete</button>
        </td>
      `;
      blogsTableBody.appendChild(row);
    });

    // Bind Edit Action
    document.querySelectorAll('.edit-blog-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = parseInt(btn.getAttribute('data-id'));
        const post = blogs.find(p => p.id === id);
        
        document.getElementById('edit-blog-id').value = post.id;
        document.getElementById('blog-title').value = post.title;
        document.getElementById('blog-category').value = post.category;
        document.getElementById('blog-author').value = post.author;
        document.getElementById('blog-excerpt').value = post.excerpt;
        document.getElementById('blog-content').value = post.content;
        
        blogImageBase64 = post.image;
        blogDropzoneText.textContent = 'Change Cover image:';
        blogSelectedImgName.textContent = 'Existing image loaded';
        blogSelectedImgName.style.display = 'block';

        document.getElementById('blog-form-title').textContent = 'Edit Article Details';
        blogFormWrapper.style.display = 'block';
        blogFormWrapper.scrollIntoView({ behavior: 'smooth' });
      });
    });

    // Bind Delete Action
    document.querySelectorAll('.delete-blog-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete this article?')) {
          const id = parseInt(btn.getAttribute('data-id'));
          const currentBlogs = window.cms.get('blog_posts');
          const updatedBlogs = currentBlogs.filter(p => p.id !== id);
          window.cms.set('blog_posts', updatedBlogs);
          showToast('Article deleted from feed.', 'success');
          loadBlogs();
        }
      });
    });
  };

  // Image Upload Logic via FileReader (Base64 conversion)
  blogDropzone.addEventListener('click', () => blogFileInput.click());
  blogFileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        blogImageBase64 = event.target.result;
        blogDropzoneText.textContent = 'Cover Image Uploaded:';
        blogSelectedImgName.textContent = file.name;
        blogSelectedImgName.style.display = 'block';
      };
      reader.readAsDataURL(file);
    }
  });

  openAddBlogBtn.addEventListener('click', () => {
    blogForm.reset();
    document.getElementById('edit-blog-id').value = '';
    blogImageBase64 = 'assets/images/strength-zone-vertical.png'; // default placeholder
    blogDropzoneText.textContent = 'Click to upload cover image';
    blogSelectedImgName.style.display = 'none';
    document.getElementById('blog-form-title').textContent = 'Write New Article';
    blogFormWrapper.style.display = 'block';
    blogFormWrapper.scrollIntoView({ behavior: 'smooth' });
  });

  blogCancelBtn.addEventListener('click', () => {
    blogFormWrapper.style.display = 'none';
    blogForm.reset();
  });

  blogForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('edit-blog-id').value;
    const title = document.getElementById('blog-title').value.trim();
    const category = document.getElementById('blog-category').value;
    const author = document.getElementById('blog-author').value.trim();
    const excerpt = document.getElementById('blog-excerpt').value.trim();
    const content = document.getElementById('blog-content').value.trim();

    const blogs = window.cms.get('blog_posts');

    if (id) {
      // Edit mode
      const blogIdx = blogs.findIndex(p => p.id === parseInt(id));
      if (blogIdx !== -1) {
        blogs[blogIdx].title = title;
        blogs[blogIdx].category = category;
        blogs[blogIdx].author = author;
        blogs[blogIdx].excerpt = excerpt;
        blogs[blogIdx].content = content;
        blogs[blogIdx].image = blogImageBase64;
        window.cms.set('blog_posts', blogs);
        showToast('Blog article updated!', 'success');
      }
    } else {
      // Add mode
      const newPost = {
        id: Date.now(),
        title,
        category,
        excerpt,
        content,
        author,
        date: new Date().toISOString().split('T')[0],
        image: blogImageBase64
      };
      blogs.unshift(newPost);
      window.cms.set('blog_posts', blogs);
      showToast('New blog article published!', 'success');
    }

    blogFormWrapper.style.display = 'none';
    loadBlogs();
  });

  /* ==========================================
     TAB: VIDEO GALLERY
     ========================================== */
  const videosTableBody = document.getElementById('admin-videos-list');
  const videoFormWrapper = document.getElementById('video-form-wrapper');
  const videoForm = document.getElementById('admin-video-form');
  const openAddVideoBtn = document.getElementById('open-add-video-btn');
  const videoCancelBtn = document.getElementById('video-form-cancel');

  const loadVideos = () => {
    const videos = window.cms.get('videos');
    videosTableBody.innerHTML = '';

    videos.forEach(video => {
      const row = document.createElement('tr');
      row.style.borderBottom = '1px solid rgba(255,255,255,0.04)';
      
      row.innerHTML = `
        <td style="padding: 16px; font-weight: 600;">${video.title}</td>
        <td style="padding: 16px;">${video.member}</td>
        <td style="padding: 16px;">${video.category}</td>
        <td style="padding: 16px; font-size: 0.8rem; max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${video.url}</td>
        <td style="padding: 16px; text-align: right;">
          <button class="btn btn-secondary delete-video-btn" data-id="${video.id}" style="padding: 6px 12px; font-size: 0.8rem; border-color: #dc2743; color: #dc2743;"><i class="fa-solid fa-trash"></i> Delete</button>
        </td>
      `;
      videosTableBody.appendChild(row);
    });

    // Delete trigger
    document.querySelectorAll('.delete-video-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete this video?')) {
          const id = parseInt(btn.getAttribute('data-id'));
          const currentVideos = window.cms.get('videos');
          const updatedVideos = currentVideos.filter(v => v.id !== id);
          window.cms.set('videos', updatedVideos);
          showToast('Video link deleted from feed.', 'success');
          loadVideos();
        }
      });
    });
  };

  openAddVideoBtn.addEventListener('click', () => {
    videoForm.reset();
    document.getElementById('edit-video-id').value = '';
    videoFormWrapper.style.display = 'block';
    videoFormWrapper.scrollIntoView({ behavior: 'smooth' });
  });

  videoCancelBtn.addEventListener('click', () => {
    videoFormWrapper.style.display = 'none';
    videoForm.reset();
  });

  videoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('video-title').value.trim();
    const member = document.getElementById('video-member').value.trim();
    const category = document.getElementById('video-category').value;
    const url = document.getElementById('video-url').value.trim();

    const videos = window.cms.get('videos');

    const newVideo = {
      id: Date.now(),
      title,
      member,
      category,
      url,
      poster: "assets/images/gym-floor-active.png", // default fallback poster
      views: 0,
      date: new Date().toISOString().split('T')[0]
    };

    videos.unshift(newVideo);
    window.cms.set('videos', videos);
    showToast('Video added successfully!', 'success');
    videoFormWrapper.style.display = 'none';
    loadVideos();
  });

  /* ==========================================
     TAB: TRAINERS
     ========================================== */
  const trainersTableBody = document.getElementById('admin-trainers-list');
  const trainerFormWrapper = document.getElementById('trainer-form-wrapper');
  const trainerForm = document.getElementById('admin-trainer-form');
  const openAddTrainerBtn = document.getElementById('open-add-trainer-btn');
  const trainerCancelBtn = document.getElementById('trainer-form-cancel');
  
  const trainerDropzone = document.getElementById('trainer-img-dropzone');
  const trainerFileInput = document.getElementById('trainer-file-input');
  const trainerDropzoneText = document.getElementById('trainer-dropzone-text');
  const trainerSelectedImgName = document.getElementById('trainer-selected-img-name');

  let trainerImageBase64 = '';

  const loadTrainers = () => {
    const trainers = window.cms.get('trainers');
    trainersTableBody.innerHTML = '';

    trainers.forEach(trainer => {
      const row = document.createElement('tr');
      row.style.borderBottom = '1px solid rgba(255,255,255,0.04)';
      
      row.innerHTML = `
        <td style="padding: 16px; font-weight: 600;">${trainer.name}</td>
        <td style="padding: 16px;">${trainer.role}</td>
        <td style="padding: 16px; font-size: 0.85rem; max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${trainer.bio}</td>
        <td style="padding: 16px; text-align: right;">
          <button class="btn btn-secondary delete-trainer-btn" data-id="${trainer.id}" style="padding: 6px 12px; font-size: 0.8rem; border-color: #dc2743; color: #dc2743;"><i class="fa-solid fa-trash"></i> Dismiss</button>
        </td>
      `;
      trainersTableBody.appendChild(row);
    });

    // Delete trigger
    document.querySelectorAll('.delete-trainer-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (confirm('Are you sure you want to dismiss this coach?')) {
          const id = parseInt(btn.getAttribute('data-id'));
          const currentTrainers = window.cms.get('trainers');
          const updatedTrainers = currentTrainers.filter(t => t.id !== id);
          window.cms.set('trainers', updatedTrainers);
          showToast('Coach profile removed.', 'success');
          loadTrainers();
        }
      });
    });
  };

  // Base64 upload for trainer profile
  trainerDropzone.addEventListener('click', () => trainerFileInput.click());
  trainerFileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        trainerImageBase64 = event.target.result;
        trainerDropzoneText.textContent = 'Trainer Profile Photo Selected:';
        trainerSelectedImgName.textContent = file.name;
        trainerSelectedImgName.style.display = 'block';
      };
      reader.readAsDataURL(file);
    }
  });

  openAddTrainerBtn.addEventListener('click', () => {
    trainerForm.reset();
    document.getElementById('edit-trainer-id').value = '';
    trainerImageBase64 = 'assets/images/strength-zone-vertical.png';
    trainerDropzoneText.textContent = 'Click to upload profile photo';
    trainerSelectedImgName.style.display = 'none';
    trainerFormWrapper.style.display = 'block';
    trainerFormWrapper.scrollIntoView({ behavior: 'smooth' });
  });

  trainerCancelBtn.addEventListener('click', () => {
    trainerFormWrapper.style.display = 'none';
    trainerForm.reset();
  });

  trainerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('trainer-name').value.trim();
    const role = document.getElementById('trainer-role').value.trim();
    const bio = document.getElementById('trainer-bio').value.trim();

    const trainers = window.cms.get('trainers');

    const newTrainer = {
      id: Date.now(),
      name,
      role,
      bio,
      image: trainerImageBase64
    };

    trainers.push(newTrainer);
    window.cms.set('trainers', trainers);
    showToast('New Trainer Coach profile created!', 'success');
    trainerFormWrapper.style.display = 'none';
    loadTrainers();
  });

  /* ==========================================
     TAB: TESTIMONIALS
     ========================================== */
  const testimonialsTableBody = document.getElementById('admin-testimonials-list');
  const testimonialFormWrapper = document.getElementById('testimonial-form-wrapper');
  const testimonialForm = document.getElementById('admin-testimonial-form');
  const openAddTestimonialBtn = document.getElementById('open-add-testimonial-btn');
  const testimonialCancelBtn = document.getElementById('testimonial-form-cancel');

  const loadTestimonials = () => {
    const testimonials = window.cms.get('testimonials');
    testimonialsTableBody.innerHTML = '';

    testimonials.forEach(t => {
      const row = document.createElement('tr');
      row.style.borderBottom = '1px solid rgba(255,255,255,0.04)';
      
      row.innerHTML = `
        <td style="padding: 16px; font-weight: 600;">${t.name}</td>
        <td style="padding: 16px;">${t.member_time}</td>
        <td style="padding: 16px; color: var(--accent-yellow); font-weight: 700;">${t.rating} ★</td>
        <td style="padding: 16px; font-size: 0.85rem; max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${t.text}</td>
        <td style="padding: 16px; text-align: right;">
          <button class="btn btn-secondary delete-testimonial-btn" data-id="${t.id}" style="padding: 6px 12px; font-size: 0.8rem; border-color: #dc2743; color: #dc2743;"><i class="fa-solid fa-trash"></i> Delete</button>
        </td>
      `;
      testimonialsTableBody.appendChild(row);
    });

    // Delete trigger
    document.querySelectorAll('.delete-testimonial-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete this testimonial?')) {
          const id = parseInt(btn.getAttribute('data-id'));
          const currentTestimonials = window.cms.get('testimonials');
          const updatedTestimonials = currentTestimonials.filter(t => t.id !== id);
          window.cms.set('testimonials', updatedTestimonials);
          showToast('Testimonial removed from feed.', 'success');
          loadTestimonials();
        }
      });
    });
  };

  openAddTestimonialBtn.addEventListener('click', () => {
    testimonialForm.reset();
    document.getElementById('edit-testimonial-id').value = '';
    testimonialFormWrapper.style.display = 'block';
    testimonialFormWrapper.scrollIntoView({ behavior: 'smooth' });
  });

  testimonialCancelBtn.addEventListener('click', () => {
    testimonialFormWrapper.style.display = 'none';
    testimonialForm.reset();
  });

  testimonialForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('testimonial-name').value.trim();
    const member_time = document.getElementById('testimonial-member-time').value.trim();
    const rating = parseFloat(document.getElementById('testimonial-rating').value);
    const text = document.getElementById('testimonial-text').value.trim();

    const testimonials = window.cms.get('testimonials');

    const newTestimonial = {
      id: Date.now(),
      name,
      member_time,
      rating,
      text
    };

    testimonials.unshift(newTestimonial);
    window.cms.set('testimonials', testimonials);
    showToast('Testimonial added to testimonials pool!', 'success');
    testimonialFormWrapper.style.display = 'none';
    loadTestimonials();
  });

  /* ==========================================
     GLOBAL RESET DATABASE
     ========================================== */
  const resetDbBtn = document.getElementById('reset-db-btn');
  resetDbBtn.addEventListener('click', () => {
    if (confirm('WARNING: This will reset all blog posts, videos, plans, and contact details to original defaults. Continue?')) {
      window.cms.reset();
      showToast('Database reset successfully! Reloading...', 'success');
      setTimeout(() => window.location.reload(), 1500);
    }
  });

  // Init default active tab
  loadTabContent('seo-contact');
});
