// C:\Users\MSI\.gemini\antigravity\scratch\nova-web\script.js
(() => {
  'use strict';

  /* ==================== CONFIG & PROJECT DATA ==================== */
  // Chỉnh sửa nhanh thông tin cá nhân & dự án tại đây trước khi đẩy lên GitHub Pages
  const SITE_CONFIG = {
    email: 'hello@novadev.vn',
    timezone: 'Asia/Ho_Chi_Minh',
  };

  const PROJECTS_DATA = {
    'lumina-os': {
      title: 'Lumina Analytics OS',
      category: 'Web App',
      year: '2026',
      summary:
        'Hệ thống bảng điều khiển phân tích tài chính thời gian thực cho doanh nghiệp SaaS, ưu tiên mật độ thông tin rõ ràng và phản hồi tức thì.',
      metrics: [
        { value: '60 FPS', label: 'Khung hình biểu đồ' },
        { value: '0.4s', label: 'Thời gian tải đầu' },
        { value: '+38%', label: 'Tốc độ thao tác' },
      ],
      highlights: [
        'Tối ưu hóa vẽ đồ thị trên HTML5 Canvas xử lý hơn 50.000 điểm dữ liệu không giật lag.',
        'Hỗ trợ đồng thời Dark/Light Mode với bảng màu tương phản đạt chuẩn WCAG AAA.',
        'Kiến trúc component tách biệt hoàn toàn, dễ mở rộng và bảo trì lâu dài.',
      ],
      tags: ['TypeScript', 'HTML5 Canvas', 'REST API', 'Design System'],
    },
    'aether-audio': {
      title: 'Aether Spatial Audio',
      category: 'UI / UX',
      year: '2026',
      summary:
        'Trang ra mắt sản phẩm tai nghe không gian 3D mang phong cách kể chuyện bằng chuyển động cuộn, làm nổi bật chất liệu và chiều sâu âm học.',
      metrics: [
        { value: '100/100', label: 'Điểm Lighthouse' },
        { value: '+52%', label: 'Tỷ lệ giữ chân' },
        { value: '32 KB', label: 'Dung lượng CSS+JS' },
      ],
      highlights: [
        'Hiệu ứng chuyển cảnh đồng bộ theo vị trí cuộn bằng GPU transform thuần.',
        'Hệ thống typography linh hoạt tự cân chỉnh kích thước từ màn hình 360px đến 4K.',
        'Tương thích chuẩn prefers-reduced-motion cho người dùng nhạy cảm chuyển động.',
      ],
      tags: ['Modern CSS3', 'Scroll Motion', 'SVG Art', 'Responsive'],
    },
    'kinetix-ai': {
      title: 'Kinetix AI Studio',
      category: 'Web App',
      year: '2025',
      summary:
        'Môi trường trực quan hóa luồng xử lý AI dạng node kéo-thả dành cho nhóm sáng tạo nội dung và kỹ sư sản phẩm.',
      metrics: [
        { value: '4x', label: 'Nhanh hơn quy trình cũ' },
        { value: '< 16ms', label: 'Độ trễ kéo-thả' },
        { value: '12K+', label: 'Người dùng thử nghiệm' },
      ],
      highlights: [
        'Đẩy toàn bộ tác vụ tính toán đồ thị sang Web Workers để giữ giao diện chính luôn mượt.',
        'Hỗ trợ phím tắt nhanh, hoàn tác nhiều bước và chia sẻ cấu hình qua liên kết tĩnh.',
        'Thiết kế thẻ nổi glassmorphism hiện đại, trực quan ở mọi cấp độ phóng to thu nhỏ.',
      ],
      tags: ['React', 'Web Workers', 'SVG Routing', 'UI Kit'],
    },
    'velvet-atelier': {
      title: 'Velvet Atelier',
      category: 'UI / UX',
      year: '2025',
      summary:
        'Cửa hàng thời trang trực tuyến lấy cảm hứng từ tạp chí nghệ thuật đương đại với bố cục bất đối xứng tinh tế và trải nghiệm mua sắm liền mạch.',
      metrics: [
        { value: '+41%', label: 'Tỷ lệ chuyển đổi' },
        { value: '99/100', label: 'Mobile UX Score' },
        { value: '0.6s', label: 'Largest Contentful Paint' },
      ],
      highlights: [
        'Hệ thống lưới editorial đa nhịp kết hợp ảnh tỷ lệ chuẩn giúp sản phẩm luôn nổi bật.',
        'Ngăn kéo giỏ hàng trượt mượt với hiệu ứng phản hồi tức thì không tải lại trang.',
        'Tối ưu trải nghiệm chạm một tay cho khách hàng mua sắm trên điện thoại.',
      ],
      tags: ['Editorial Grid', 'Micro-Interactions', 'E-Commerce UI', 'SEO'],
    },
    'prism-flow': {
      title: 'Prism Flow Engine',
      category: 'Hiệu ứng',
      year: '2026',
      summary:
        'Thư viện hiệu ứng hạt từ tính và ánh sáng nền tương tác chuột không phụ thuộc bên thứ ba, sẵn sàng nhúng vào mọi website tĩnh.',
      metrics: [
        { value: '3.8 KB', label: 'Gzipped Size' },
        { value: '60 FPS', label: 'Ổn định trên Mobile' },
        { value: '0 Deps', label: 'Không thư viện phụ' },
      ],
      highlights: [
        'Tự động giảm mật độ hạt trên thiết bị màn hình nhỏ và tạm dừng khi ẩn tab trình duyệt.',
        'Hỗ trợ co giãn DPR (Retina) cho nét vẽ sắc bén trên màn hình độ phân giải cao.',
        'Tích hợp đồng bộ màu sắc động ngay khi người dùng chuyển chế độ Sáng / Tối.',
      ],
      tags: ['HTML5 Canvas', 'Vanilla JS', 'Physics Loop', 'DPR Scaling'],
    },
    'orbit-docs': {
      title: 'Orbit Cloud Docs',
      category: 'Web App',
      year: '2025',
      summary:
        'Cổng tài liệu kỹ thuật tĩnh tối ưu cho tốc độ đọc, tích hợp tìm kiếm toàn văn tức thì qua phím tắt và triển khai trực tiếp trên GitHub Pages.',
      metrics: [
        { value: '12ms', label: 'Tốc độ tìm kiếm' },
        { value: '100%', label: 'Triển khai tĩnh' },
        { value: 'AAA', label: 'Độ tương phản đọc' },
      ],
      highlights: [
        'Bộ chỉ mục tìm kiếm phía client cho kết quả ngay khi gõ không cần máy chủ backend.',
        'Sao chép đoạn mã nguồn một chạm kèm phản hồi trạng thái rõ ràng.',
        'Cấu trúc HTML ngữ nghĩa tối ưu cho bộ máy tìm kiếm và trình đọc màn hình.',
      ],
      tags: ['Static Site', 'Client Search', 'Accessibility', 'GitHub Pages'],
    },
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ==================== TOAST HELPER ==================== */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  /* ==================== THEME TOGGLE ==================== */
  function initTheme() {
    const html = document.documentElement;
    const toggleBtn = document.getElementById('theme-toggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    const stored = localStorage.getItem('nova-theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const initialTheme = stored || (systemPrefersLight ? 'light' : 'dark');

    applyTheme(initialTheme, false);

    function applyTheme(theme, notify) {
      html.setAttribute('data-theme', theme);
      localStorage.setItem('nova-theme', theme);
      if (themeMeta) {
        themeMeta.setAttribute('content', theme === 'dark' ? '#07080d' : '#f6f7fb');
      }
      if (notify) {
        showToast(theme === 'dark' ? 'Đã chuyển sang chế độ Tối' : 'Đã chuyển sang chế độ Sáng');
      }
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const current = html.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark', true);
      });
    }
  }

  /* ==================== AMBIENT INTERACTIVE CANVAS ==================== */
  function initAmbientCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let rafId = null;
    const mouse = { x: -9999, y: -9999, active: false };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 28 : 54;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: Math.random() * 1.7 + 0.8,
      }));
    }

    function getPalette() {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      return {
        dot: isLight ? 'rgba(79, 70, 229, 0.28)' : 'rgba(110, 231, 183, 0.36)',
        lineRgb: isLight ? '79, 70, 229' : '129, 140, 248',
        maxAlpha: isLight ? 0.12 : 0.16,
      };
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      const { dot, lineRgb, maxAlpha } = getPalette();
      const linkDist = width < 768 ? 105 : 138;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 130) {
            const force = (130 - dist) / 130;
            p.x += (dx / dist) * force * 0.9;
            p.y += (dy / dist) * force * 0.9;
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dot;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * maxAlpha;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    }

    function start() {
      if (!rafId) rafId = window.requestAnimationFrame(draw);
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    let resizeTimeout = null;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(resize, 150);
    });

    if (isFinePointer) {
      window.addEventListener(
        'mousemove',
        (e) => {
          mouse.x = e.clientX;
          mouse.y = e.clientY;
          mouse.active = true;
        },
        { passive: true }
      );
      window.addEventListener('mouseleave', () => {
        mouse.active = false;
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    resize();
    start();
  }

  /* ==================== SCROLL PROGRESS & ACTIVE NAV ==================== */
  function initScrollUI() {
    const progressBar = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');
    const navLinks = Array.from(document.querySelectorAll('.nav-link'));
    const sections = Array.from(document.querySelectorAll('main > section[id]'));

    let ticking = false;
    function updateScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${ratio})`;
      }
      if (navbar) {
        navbar.classList.toggle('is-scrolled', scrollTop > 24);
      }
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateScroll);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateScroll();

    if ('IntersectionObserver' in window && sections.length && navLinks.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.section === id);
            });
          });
        },
        { rootMargin: '-40% 0px -48% 0px', threshold: 0 }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ==================== REVEAL & ANIMATED COUNTERS ==================== */
  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    if (!target || el.dataset.counted === 'true') return;
    el.dataset.counted = 'true';

    if (prefersReducedMotion) {
      el.textContent = String(target);
      return;
    }

    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }
    window.requestAnimationFrame(step);
  }

  function initRevealAndCounters() {
    const revealItems = Array.from(document.querySelectorAll('.reveal'));
    if (!revealItems.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => {
        el.classList.add('is-visible');
        el.querySelectorAll('.counter').forEach(animateCounter);
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          window.setTimeout(() => {
            el.classList.add('is-visible');
            el.querySelectorAll('.counter').forEach(animateCounter);
          }, delay);
          obs.unobserve(el);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    revealItems.forEach((el) => observer.observe(el));
  }

  /* ==================== SPOTLIGHT, 3D TILT & MAGNETIC BUTTONS ==================== */
  function initPointerEffects() {
    if (!isFinePointer || prefersReducedMotion) return;

    // Spotlight cursor glow on cards
    const cards = document.querySelectorAll('.spotlight-card');
    cards.forEach((card) => {
      card.addEventListener(
        'mousemove',
        (e) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
          card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        },
        { passive: true }
      );
    });

    // Subtle 3D tilt on Hero Showcase Card
    const tiltCard = document.getElementById('hero-tilt-card');
    if (tiltCard) {
      tiltCard.addEventListener('mousemove', (e) => {
        const rect = tiltCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-y * 9).toFixed(2);
        const rotateY = (x * 11).toFixed(2);
        tiltCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });
      tiltCard.addEventListener('mouseleave', () => {
        tiltCard.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }

    // Gentle magnetic pull on primary buttons
    const magneticButtons = document.querySelectorAll('.magnetic');
    magneticButtons.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  /* ==================== LIVE VIETNAM CLOCK ==================== */
  function initLiveClock() {
    const timeEl = document.getElementById('live-clock');
    const dateEl = document.getElementById('live-date');
    if (!timeEl || !dateEl) return;

    const timeFormatter = new Intl.DateTimeFormat('vi-VN', {
      timeZone: SITE_CONFIG.timezone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    const dateFormatter = new Intl.DateTimeFormat('vi-VN', {
      timeZone: SITE_CONFIG.timezone,
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    function tick() {
      const now = new Date();
      timeEl.textContent = timeFormatter.format(now);
      dateEl.textContent = dateFormatter.format(now);
    }

    tick();
    window.setInterval(tick, 1000);
  }

  /* ==================== PROJECT FILTERS & MODAL ==================== */
  function initProjects() {
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const projectCards = Array.from(document.querySelectorAll('.project-card'));

    // Category Filter
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter || 'all';
        filterButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        projectCards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });

    // Modal References
    const modal = document.getElementById('project-modal');
    const closeBtn = document.getElementById('modal-close');
    const dismissBtn = document.getElementById('modal-dismiss');
    const modalCta = document.getElementById('modal-cta');
    const modalTitle = document.getElementById('modal-title');
    const modalCategory = document.getElementById('modal-category');
    const modalYear = document.getElementById('modal-year');
    const modalSummary = document.getElementById('modal-summary');
    const modalMetrics = document.getElementById('modal-metrics');
    const modalHighlights = document.getElementById('modal-highlights');
    const modalTags = document.getElementById('modal-tags');

    if (!modal) return;
    let lastFocused = null;

    function openModal(projectId) {
      const data = PROJECTS_DATA[projectId];
      if (!data) return;

      lastFocused = document.activeElement;
      modalTitle.textContent = data.title;
      modalCategory.textContent = data.category;
      modalYear.textContent = data.year;
      modalSummary.textContent = data.summary;

      modalMetrics.innerHTML = data.metrics
        .map((m) => `<div class="modal-metric"><strong>${m.value}</strong><span>${m.label}</span></div>`)
        .join('');

      modalHighlights.innerHTML = data.highlights.map((item) => `<li>${item}</li>`).join('');
      modalTags.innerHTML = data.tags.map((t) => `<span class="tag">${t}</span>`).join('');

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    projectCards.forEach((card) => {
      const id = card.dataset.projectId;
      card.addEventListener('click', () => openModal(id));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(id);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (dismissBtn) dismissBtn.addEventListener('click', closeModal);
    if (modalCta) modalCta.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }

  /* ==================== MOBILE NAVIGATION DRAWER ==================== */
  function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!menuToggle || !mobileMenu) return;

    function setOpen(open) {
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileMenu.classList.toggle('is-open', open);
      mobileMenu.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  /* ==================== CONTACT FORM, CLIPBOARD & FOOTER ==================== */
  function initContactAndUtils() {
    const emailEl = document.getElementById('contact-email');
    const copyBtn = document.getElementById('copy-email-btn');
    const form = document.getElementById('contact-form');
    const formNote = document.getElementById('form-note');
    const submitBtn = document.getElementById('submit-btn');
    const backTopBtn = document.getElementById('back-to-top');
    const yearEl = document.getElementById('year');

    if (emailEl) emailEl.textContent = SITE_CONFIG.email;
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Copy email to clipboard
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(SITE_CONFIG.email);
          } else {
            const temp = document.createElement('textarea');
            temp.value = SITE_CONFIG.email;
            temp.style.position = 'fixed';
            temp.style.opacity = '0';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
          }
          copyBtn.textContent = 'Đã sao chép';
          showToast(`Đã sao chép ${SITE_CONFIG.email}`);
          window.setTimeout(() => {
            copyBtn.textContent = 'Sao chép';
          }, 2000);
        } catch {
          showToast('Không thể sao chép tự động, vui lòng bôi đen email.');
        }
      });
    }

    // Contact form validation & static-site friendly handling
    if (form && formNote && submitBtn) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.elements.name.value.trim();
        const email = form.elements.email.value.trim();
        const message = form.elements.message.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 2) {
          formNote.textContent = 'Vui lòng nhập tên của bạn (ít nhất 2 ký tự).';
          formNote.classList.add('is-error');
          return;
        }
        if (!emailPattern.test(email)) {
          formNote.textContent = 'Địa chỉ email chưa đúng định dạng.';
          formNote.classList.add('is-error');
          return;
        }
        if (message.length < 10) {
          formNote.textContent = 'Vui lòng mô tả ngắn dự án (ít nhất 10 ký tự).';
          formNote.classList.add('is-error');
          return;
        }

        formNote.classList.remove('is-error');
        const label = submitBtn.querySelector('.btn__label');
        submitBtn.disabled = true;
        if (label) label.textContent = 'Đang xử lý...';

        // Trên GitHub Pages (web tĩnh), có thể thay đoạn này bằng fetch tới Formspree / Web3Forms
        window.setTimeout(() => {
          submitBtn.disabled = false;
          if (label) label.textContent = 'Gửi lời nhắn ngay';
          form.reset();
          formNote.textContent = `Cảm ơn ${name}! Lời nhắn đã được ghi nhận — chúng tôi sẽ phản hồi sớm nhất.`;
          showToast('Đã gửi lời nhắn thành công!');
        }, 550);
      });
    }

    // Smooth Back-to-top
    if (backTopBtn) {
      backTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }
  }

  /* ==================== BOOTSTRAP ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initAmbientCanvas();
    initScrollUI();
    initRevealAndCounters();
    initPointerEffects();
    initLiveClock();
    initProjects();
    initMobileMenu();
    initContactAndUtils();
  });
})();
