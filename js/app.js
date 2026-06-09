/* ==========================================================================
   APP CONTROLLER — js/app.js
   Responsive menus, custom magnetic cursors, counters, reveal observers, templates
   ========================================================================== */

function getAbsoluteUrl(relativePath) {
  if (!relativePath) return '';
  if (/^(https?:\/\/|mailto:|tel:|#)/i.test(relativePath)) {
    return relativePath;
  }
  let base = window.location.href.split('#')[0];
  let urlObj = new URL(base);
  if (!urlObj.pathname.endsWith('/') && !urlObj.pathname.endsWith('.html')) {
    urlObj.pathname = urlObj.pathname + '/';
  }
  return new URL(relativePath, urlObj.href).href;
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});

class App {
  constructor() {
    this.router = new Router();
    this.modal = null;
  }

  init() {
    this.router.onRouteChange = (route) => this.renderPage(route);
    this.initCursor();
    this.initNavbar();
    this.initModal();
  }

  /* ==========================================================================
     CUSTOM MAGNETIC CURSOR
     ========================================================================== */
  initCursor() {
    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    let mx = 0, my = 0; // Mouse coords
    let cx = 0, cy = 0; // Ring coords

    document.addEventListener('mousemove', e => {
      mx = e.clientX;
      my = e.clientY;
    });

    const animateRing = () => {
      // Linear interpolation (lerp) for smooth tracking
      cx += (mx - cx) * 0.16;
      cy += (my - cy) * 0.16;

      dot.style.transform = `translate(${mx - 3}px, ${my - 3}px)`;
      ring.style.left = cx + 'px';
      ring.style.top = cy + 'px';

      requestAnimationFrame(animateRing);
    };
    animateRing();

    // Hover scale triggers
    const hoverSelectors = 'a, button, .card, .project-card, .preview-card, .filter-btn, .modal-close';
    document.addEventListener('mouseover', e => {
      if (e.target.closest(hoverSelectors)) {
        ring.classList.add('hover');
      }
    });

    document.addEventListener('mouseout', e => {
      if (e.target.closest(hoverSelectors)) {
        ring.classList.remove('hover');
      }
    });
  }

  /* ==========================================================================
     RESPONSIVE NAVBAR SCROLLED STATE & TOGGLE
     ========================================================================== */
  initNavbar() {
    const navbar = document.querySelector('.navbar');
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });

    if (toggle && links) {
      toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        links.classList.toggle('open');
      });

      links.addEventListener('click', () => {
        toggle.classList.remove('active');
        links.classList.remove('open');
      });
    }
  }

  /* ==========================================================================
     MODAL CONTROLS (IFRAME/CONTENT RENDERING)
     ========================================================================== */
  initModal() {
    this.modal = document.getElementById('projectModal');
    if (!this.modal) return;

    this.modal.querySelector('.modal-close').addEventListener('click', () => this.closeModal());
    this.modal.addEventListener('click', e => {
      if (e.target === this.modal) this.closeModal();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') this.closeModal();
    });
  }

  openModal(project) {
    if (!this.modal) return;
    const title = this.modal.querySelector('.modal-title');
    const body = this.modal.querySelector('.modal-body');
    title.textContent = `Bài ${project.id}: ${project.title}`;

    // Build the tab contents
    let tabWorkContent = '';
    if (project.type === 'iframe') {
      tabWorkContent = `<iframe src="${getAbsoluteUrl(project.src)}" title="${project.title}"></iframe>`;
    } else if (project.type === 'external') {
      tabWorkContent = `
        <div class="modal-info" style="text-align:center;padding:80px 20px;">
          <p style="font-size:1.2rem;margin-bottom:30px;color:var(--text-secondary);">
            Bài tập thực hành này được lưu trữ bên ngoài. Click nút dưới để xem tài liệu chi tiết.
          </p>
          <a href="${getAbsoluteUrl(project.url)}" target="_blank" rel="noopener" class="external-link-btn">
            📄 Xem tài liệu đính kèm
          </a>
        </div>`;
    } else if (project.type === 'html') {
      tabWorkContent = `<div class="modal-info">${project.html}</div>`;
    }

    const stepsHtml = (project.steps || []).map((step, idx) => `
      <div class="step-item">
        <div class="step-icon">${step.icon}</div>
        <div class="step-details">
          <span class="step-label">Bước ${idx + 1}: ${step.label}</span>
          <p class="step-desc">${step.desc}</p>
        </div>
      </div>
    `).join('');

    body.innerHTML = `
      <div class="modal-tabs">
        <button class="modal-tab-btn active" data-tab="work">📄 Bài làm</button>
        <button class="modal-tab-btn" data-tab="summary">📋 Tóm tắt & Quá trình</button>
      </div>
      <div class="modal-tab-content active" id="tab-work">
        ${tabWorkContent}
      </div>
      <div class="modal-tab-content" id="tab-summary">
        <div class="project-summary-view">
          <div class="summary-section">
            <h4>🎯 Mục tiêu bài tập</h4>
            <p>${project.info || 'Chưa cập nhật mục tiêu cụ thể cho bài thực hành này.'}</p>
          </div>
          
          ${stepsHtml ? `
          <div class="summary-section">
            <h4>🔄 Quá trình thực hiện</h4>
            <div class="step-list">
              ${stepsHtml}
            </div>
          </div>
          ` : ''}
          
          ${project.conclusion ? `
          <div class="summary-section">
            <h4>💡 Kết luận rút ra</h4>
            <p class="conclusion-text">${project.conclusion}</p>
          </div>
          ` : ''}
          
          ${project.pdf ? `
          <div class="summary-section download-section">
            <h4>📎 Sản phẩm đính kèm</h4>
            <a href="${getAbsoluteUrl(project.pdf)}" download class="pdf-download-btn">
              <span class="btn-icon">📥</span> Tải báo cáo chi tiết (PDF)
            </a>
          </div>
          ` : ''}
        </div>
      </div>
    `;

    // Add event listeners for the tabs
    const tabBtns = body.querySelectorAll('.modal-tab-btn');
    const tabContents = body.querySelectorAll('.modal-tab-content');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        body.querySelector(`#tab-${tabName}`).classList.add('active');
      });
    });

    this.modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  closeModal() {
    if (!this.modal) return;
    this.modal.classList.remove('active');
    document.body.style.overflow = '';
    const body = this.modal.querySelector('.modal-body');
    setTimeout(() => { body.innerHTML = ''; }, 300);
  }

  /* ==========================================================================
     PAGE ROUTING & SCROLL REVEALS
     ========================================================================== */
  renderPage(route) {
    const app = document.getElementById('app');
    switch (route) {
      case 'home':
        app.innerHTML = this.renderHome();
        break;
      case 'summary':
        app.innerHTML = this.renderSummary();
        break;
      case 'projects':
        app.innerHTML = this.renderProjects();
        break;
      default:
        app.innerHTML = this.renderHome();
    }
    this.initScrollReveal();
    this.initPageInteractions(route);
  }

  initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (!reveals.length) return;

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, idx * 70); // Stagger element load triggers
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    reveals.forEach(el => revealObserver.observe(el));
  }

  initPageInteractions(route) {
    if (route === 'home') this.initHomeInteractions();
    if (route === 'summary') this.initSummaryInteractions();
    if (route === 'projects') this.initProjectsInteractions();
  }

  /* ==========================================================================
     INTERACTIONS FOR HOME PAGE
     ========================================================================== */
  initHomeInteractions() {
    // Open modal on clicking featured exercise previews
    document.querySelectorAll('.preview-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.id);
        const p = PROJECTS.find(item => item.id === id);
        if (p) this.openModal(p);
      });
    });

    // Animate progress skill bars on intersection
    const bars = document.querySelectorAll('.skill-fill');
    const skillObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    bars.forEach(bar => skillObserver.observe(bar));

    // Smooth scroll trigger
    const scrollBtn = document.getElementById('btnAboutScroll');
    if (scrollBtn) {
      scrollBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const dest = document.getElementById('about');
        if (dest) dest.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }

  /* ==========================================================================
     INTERACTIONS FOR SUMMARY PAGE (COUNT-UP COUNTERS)
     ========================================================================== */
  initSummaryInteractions() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(el => {
      const target = parseInt(el.dataset.target);
      let current = 0;
      const duration = 1200; // Total count-up duration in ms
      const steps = 60;
      const stepIncrement = target / steps;
      const stepDuration = duration / steps;

      const countUp = () => {
        current += stepIncrement;
        if (current < target) {
          el.textContent = Math.floor(current);
          setTimeout(countUp, stepDuration);
        } else {
          el.textContent = target;
        }
      };

      const obs = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
          countUp();
          obs.unobserve(el);
        }
      }, { threshold: 0.3 });
      obs.observe(el);
    });
  }

  /* ==========================================================================
     INTERACTIONS FOR PROJECTS PAGE
     ========================================================================== */
  initProjectsInteractions() {
    this.bindProjectCards();
  }

  bindProjectCards() {
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.pdf-btn')) {
          // Let the default link click handle download, do not open modal
          return;
        }
        const id = parseInt(card.dataset.id);
        const p = PROJECTS.find(item => item.id === id);
        if (p) this.openModal(p);
      });
    });
  }

  /* ==========================================================================
     PAGE RENDER TEMPLATES
     ========================================================================== */
  renderHome() {
    const featuredProjects = PROJECTS.slice(0, 3);
    return `
      <!-- HERO -->
      <section class="hero">
        <div class="container" style="width: 100%;">
          <div class="hero-grid-wrapper">
            <!-- Left Text Content -->
            <div class="hero-content">
              <div class="hero-badge reveal">
                <span class="dot"></span> Lớp: ${PROFILE.classCode}
              </div>
              <h1 class="hero-title reveal">
                Hồ sơ Năng lực số<br>
                <span class="text-gradient">AI & Công nghệ số</span>
              </h1>
              <p class="hero-subtitle reveal">
                Hệ thống hóa toàn diện các kỹ năng số thực hành, minh chứng cho năng lực ứng dụng công nghệ đột phá, tư duy giải thuật có trách nhiệm học thuật cao.
              </p>
              <div class="hero-actions reveal">
                <a href="#projects" class="btn btn-primary">Khám phá Bài tập →</a>
                <a href="#about" class="btn btn-outline" id="btnAboutScroll">Hồ sơ Sinh viên</a>
              </div>
            </div>

            <!-- Right Orbital Core Visual Mockup -->
            <div class="hero-visual reveal-scale">
              <div class="cosmic-core">
                <div class="core-sphere"></div>
                <div class="orbit orbit-1"></div>
                <div class="orbit orbit-2"></div>
                <div class="orbit orbit-3"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- LỜI GIỚI THIỆU -->
      <section class="section intro-section" id="intro">
        <div class="container">
          <div class="intro-card reveal">
            <div class="intro-card-inner">
              <div class="intro-header">
                <div class="intro-icon-wrap">🌟</div>
                <div>
                  <h3 class="intro-heading">Lời giới thiệu</h3>
                  <span class="intro-author">— ${PROFILE.name} · ${PROFILE.studentId}</span>
                </div>
              </div>
              <div class="intro-divider"></div>
              <div class="intro-body">
                <p class="intro-para">
                  Em là sinh viên <strong>Trần Ngọc Anh</strong>, ngành Công nghệ Thông tin tại Trường Đại học Công nghệ (UET) – Đại học Quốc gia Hà Nội, với định hướng phát triển trong các lĩnh vực Trí tuệ Nhân tạo (Artificial Intelligence), Tối ưu hóa Hệ thống (System Optimization) và Chuyển đổi số (Digital Transformation).
                </p>
                <p class="intro-para">
                  Portfolio này được xây dựng nhằm ghi lại hành trình học tập, nghiên cứu và phát triển kỹ năng công nghệ của em trong suốt quá trình đào tạo. Đây không chỉ là nơi tổng hợp các kiến thức và dự án liên quan đến quản lý dữ liệu, tìm kiếm và khai thác thông tin khoa học, kỹ thuật Prompt Engineering, cũng như ứng dụng các công nghệ AI tạo sinh, mà còn phản ánh quá trình rèn luyện tư duy phân tích, khả năng tự học và giải quyết vấn đề.
                </p>
                <p class="intro-para">
                  Thông qua các sản phẩm và nội dung được trình bày, em mong muốn thể hiện tinh thần học hỏi không ngừng, năng lực ứng dụng công nghệ vào thực tiễn, cùng cam kết sử dụng trí tuệ nhân tạo một cách có trách nhiệm, minh bạch và tuân thủ các nguyên tắc về đạo đức cũng như liêm chính học thuật (Academic Integrity).
                </p>
              </div>
              <div class="intro-tags">
                <span class="intro-tag">🤖 Artificial Intelligence</span>
                <span class="intro-tag">⚙️ System Optimization</span>
                <span class="intro-tag">🌐 Digital Transformation</span>
                <span class="intro-tag">📚 Academic Integrity</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ABOUT ME -->
      <section class="section" id="about">
        <div class="container">
          <span class="section-label reveal">Hồ sơ</span>
          <h2 class="section-title reveal">Thẻ định danh <span class="text-gradient">Sinh viên</span></h2>
          <p class="section-desc reveal">Sơ lược lý lịch trích ngang và năng lực thực hành kỹ thuật số môn học.</p>

          <div class="about-grid">
            <!-- Futuristic Student ID Scanner Card Column -->
            <div class="id-badge-wrapper reveal-left">
              <div class="id-badge">
                <div class="id-header">
                  <span class="id-header-title">VNU AI STUDENT PASS</span>
                  <span style="font-family:var(--font-mono); font-size: 0.7rem; color: var(--text-muted);">SECURE ID</span>
                </div>
                <div class="id-badge-body">
                  <div class="id-avatar-container">
                    ${PROFILE.avatar.replace(/src="([^"]+)"/, (match, src) => `src="${getAbsoluteUrl(src)}"`)}
                  </div>
                  <div class="id-info">
                    <p><span class="highlight">Họ Tên:</span> ${PROFILE.name}</p>
                    <p>MSSV: <span class="highlight">${PROFILE.studentId}</span></p>
                    <p>Trường: <span class="highlight">${PROFILE.university}</span></p>
                    <p>Khoa: <span class="highlight">${PROFILE.faculty}</span></p>
                    <p>Môn học: <span class="highlight">${COURSE.name}</span></p>
                    <span class="id-tag">ACTIVE IN HK2</span>
                  </div>
                </div>
                <div class="id-extra-details">
                  <div class="id-divider"></div>
                  <p class="id-bio">"${PROFILE.bio}"</p>
                  <div class="id-divider"></div>
                  <div class="id-hobbies-section">
                    <span class="id-detail-title">🍀 Sở thích:</span>
                    <div class="id-hobby-chips">
                      ${HOBBIES.map(h => `<span class="id-hobby-chip">${h.icon} ${h.name}</span>`).join('')}
                    </div>
                  </div>
                  <div class="id-divider"></div>
                  <div class="id-career-section">
                    <span class="id-detail-title">🚀 Định hướng nghề nghiệp:</span>
                    <p class="id-career-desc">${CAREER_GOAL}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Skills Column -->
            <div class="reveal-right">
              <div class="skills-section">
                <h3 style="font-family:var(--font-heading); margin-bottom: var(--space-lg); font-size: 1.25rem;">Năng Lực Kỹ Năng Số Tích Lũy</h3>
                ${SKILLS.map(s => `
                  <div class="skill-item">
                    <div class="skill-header">
                      <span class="skill-name">${s.name}</span>
                      <span class="skill-percent">${s.percent}%</span>
                    </div>
                    <div class="skill-bar">
                      <div class="skill-fill" style="--skill-width:${s.percent}%"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- STAGGERED TIMELINE -->
      <section class="section">
        <div class="container">
          <span class="section-label reveal">Tiến trình</span>
          <h2 class="section-title reveal">Lộ trình <span class="text-gradient">Học tập & Sáng tạo</span></h2>
          <p class="section-desc reveal" style="text-align: center; margin-left: auto; margin-right: auto;">Phân phối các bài tập thực nghiệm theo tiến độ các tuần học tập tại VNU.</p>
          
          <div class="timeline">
            <div class="timeline-container">
              ${TIMELINE.map((t, idx) => `
                <div class="timeline-item reveal">
                  <div class="card timeline-card">
                    <div class="timeline-date">${t.date}</div>
                    <h3 class="timeline-title">${t.title}</h3>
                    <p class="timeline-desc">${t.desc}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- PORTFOLIO & LEARNING GOALS -->
      <section class="section" id="goals">
        <div class="container">
          <span class="section-label reveal">Định hướng</span>
          <h2 class="section-title reveal">Mục tiêu <span class="text-gradient">Học tập & Portfolio</span></h2>
          <p class="section-desc reveal" style="text-align: center; margin-left: auto; margin-right: auto;">Xác định rõ ràng mục tiêu học tập học kỳ và mục tiêu xây dựng hồ sơ năng lực số.</p>
          
          <div class="goals-split-grid">
            <!-- Cột 1: Mục tiêu học tập -->
            <div class="goals-column reveal-left">
              <h3 class="goals-column-title">📖 Mục tiêu Học tập Học kỳ</h3>
              <div class="goals-list">
                ${LEARNING_GOALS.map((g, idx) => `
                  <div class="card goal-item-card">
                    <div class="goal-item-icon">${g.icon}</div>
                    <div class="goal-item-content">
                      <h4>${g.title}</h4>
                      <p>${g.desc}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Cột 2: Mục tiêu portfolio -->
            <div class="goals-column reveal-right">
              <h3 class="goals-column-title">✨ Mục tiêu của Portfolio</h3>
              <div class="goals-list">
                ${PORTFOLIO_GOALS.map((g, idx) => `
                  <div class="card goal-item-card">
                    <div class="goal-item-icon">${g.icon}</div>
                    <div class="goal-item-content">
                      <h4>${g.title}</h4>
                      <p>${g.desc}</p>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FEATURED PREVIEW -->
      <section class="section" style="padding-bottom:var(--space-4xl);">
        <div class="container">
          <span class="section-label reveal">Tiêu biểu</span>
          <h2 class="section-title reveal">Bài thực hành <span class="text-gradient">Nổi bật</span></h2>
          <p class="section-desc reveal">Lọc ra 3 sản phẩm thực nghiệm ấn tượng nhất trong chặng đường học tập.</p>

          <div class="preview-grid">
            ${featuredProjects.map((p, idx) => `
              <div class="card preview-card reveal-scale" data-id="${p.id}" style="transition-delay:${idx * 80}ms">
                <div class="card-number">EXERCISE 0${p.id}</div>
                <h3>${p.title}</h3>
                <p>${p.description}</p>
                <span class="card-arrow">Xem chi tiết bài tập học phần →</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      ${this.renderFooter()}
    `;
  }

  renderProjects() {
    return `
      <section class="section">
        <div class="container">
          <span class="section-label reveal">Sản phẩm</span>
          <h2 class="section-title reveal">Kho lưu trữ <span class="text-gradient">Bài tập Thực hành</span></h2>
          <p class="section-desc reveal">Toàn bộ 6 bài thực nghiệm trong chương trình học phần — nhấn vào từng bài để xem chi tiết.</p>

          <!-- Projects grid -->
          <div class="projects-grid">
            ${PROJECTS.map(p => this.projectCard(p)).join('')}
          </div>
        </div>
      </section>

      ${this.renderFooter()}
    `;
  }

  projectCard(p) {
    const hasUrl = p.url && p.url !== '#';
    const tag = p.tags[0] || 'AI Course';
    return `
      <div class="card project-card reveal-scale" data-id="${p.id}">
        <span class="card-idx">0${p.id}</span>
        <span class="card-tag">${tag}</span>
        <h3>
          <span class="card-icon-container">${p.icon}</span> ${p.title}
        </h3>
        <p>${p.description}</p>
        <div style="margin-top: auto; font-size: var(--fs-xs); color: var(--text-muted); margin-bottom: 12px; font-family:var(--font-mono);">
          📅 ĐĂNG TẢI: ${p.date}
        </div>
        <div class="card-footer">
          <span class="card-open">${hasUrl ? 'Mở bài thực hành ↗' : 'Chưa cập nhật'}</span>
          ${p.pdf ? `<a href="${getAbsoluteUrl(p.pdf)}" download class="pdf-btn" title="Tải file PDF bài làm"><span style="margin-right:4px;">📥</span> PDF</a>` : ''}
        </div>
      </div>
    `;
  }

  renderSummary() {
    return `
      <section class="section">
        <div class="container">
          <div style="text-align: center; margin-bottom: var(--space-3xl);">
            <span class="section-label reveal">Tổng kết</span>
            <h2 class="section-title reveal">Tổng kết <span class="text-gradient">Hành trình khóa học</span></h2>
            <p class="section-desc reveal" style="margin: 0 auto;">Nhìn lại chặng đường nghiên cứu, cảm nhận cá nhân và những bài học tự phản biện sâu sắc đút kết.</p>
          </div>

          <!-- Counter strips -->
          <div class="stats-strip">
            <div class="stat-item reveal">
              <div class="stat-number" data-target="6">0</div>
              <div class="stat-label">Bài tập</div>
            </div>
            <div class="stat-item reveal">
              <div class="stat-number" data-target="96">0</div>
              <div class="stat-label">% Năng lực đạt được</div>
            </div>
            <div class="stat-item reveal">
              <div class="stat-number" data-target="60">0</div>
              <div class="stat-label">Giờ thực nghiệm</div>
            </div>
            <div class="stat-item reveal">
              <div class="stat-number" data-target="100">0</div>
              <div class="stat-label">% Cam kết Liêm chính</div>
            </div>
          </div>

          <!-- Personal reflections grid -->
          <div class="reflection-section">
            <span class="section-label reveal">Cảm tưởng</span>
            <h3 class="section-title reveal" style="font-size: var(--fs-2xl); margin-bottom: var(--space-xl)">Tự phản biện & <span class="text-gradient">Thu hoạch thực tế</span></h3>

            <div class="reflection-grid">
              <!-- Card 1 -->
              <div class="card reflection-card reveal-left">
                <h4>💭 Trải nghiệm & Cảm nhận cá nhân</h4>
                <p>
                  Khóa học "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo" thực sự là một cột mốc ý nghĩa trong chặng đường sinh viên năm nhất. Quá trình làm các bài tập từ sắp xếp cây thư mục cho đến viết Prompt AI, quản lý Trello hay thiết kế Infographic giúp em nhận thấy công nghệ số không chỉ là các công cụ rời rạc mà là một hệ sinh thái hỗ trợ học tập vô giá. Em cảm nhận rõ rệt việc cải thiện hiệu suất học tập sau khi biết khai thác các toán tử nâng cao trên công cụ tìm kiếm và phân rã các tác vụ phức tạp bằng Prompt chuyên sâu.
                </p>
              </div>

              <!-- Card 2 -->
              <div class="card reflection-card reveal-right">
                <h4>🎯 Kiến thức & Kỹ năng quan trọng nhất</h4>
                <p>
                  Hai kỹ năng quan trọng nhất mà em tích lũy được là: (1) **Prompt Engineering nâng cao** - biết cách thiết kế cấu trúc prompt rõ ràng bao gồm ngữ cảnh, yêu cầu đầu ra và kiểm soát lỗi của mô hình AI; (2) **Quản lý hợp tác số** - cách thức điều phối công việc nhóm thông qua sơ đồ Kanban trên Trello, thiết lập tiêu chí chấm điểm và tự xử lý các xung đột giao tiếp online. Điều này tạo nền tảng vững chắc cho bất kỳ dự án công nghệ nào trong tương lai.
                </p>
              </div>

              <!-- Card 3 -->
              <div class="card reflection-card reveal-left" style="margin-top: 15px;">
                <h4>⭐ Sản phẩm đắc ý nhất</h4>
                <p>
                  Sản phẩm làm em thỏa mãn nhất chính là **Hệ thống AI Prompt hỗ trợ học toán cao cấp (Bài 3)** và sản phẩm **Infographic học thuật trực quan hóa lập trình OOP bằng AI (Bài 5)**. Việc chuyển dịch từ một Prompt đơn thuần, mơ hồ sang các Prompt tinh chỉnh nhiều bước, định nghĩa cấu trúc dữ liệu chính xác đã chứng minh được sức mạnh hỗ trợ của LLM khi được định hướng đúng đắn.
                </p>
              </div>

              <!-- Card 4 -->
              <div class="card reflection-card reveal-right" style="margin-top: 15px;">
                <h4>🚧 Thách thức & Giải pháp vượt khó</h4>
                <p>
                  Thách thức lớn nhất trong quá trình học tập là việc **duy trì tính liêm chính học thuật** khi sử dụng các công cụ AI tạo sinh. Sự dễ dàng và tốc độ trả lời của ChatGPT rất dễ làm người học lười tư duy. Để vượt qua, em đã thiết lập quy tắc "15 phút bế tắc" (tự suy nghĩ độc lập ít nhất 15 phút trước khi hỏi AI) và cam kết luôn tự tay viết mã nguồn, tự tay đọc kỹ tài liệu gốc để kiểm chứng lại tất cả các thông tin do AI cung cấp.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CAM KẾT LIÊM CHÍNH HỌC THUẬT -->
      <section class="section commitment-section" style="padding-top: 0; padding-bottom: var(--space-4xl);">
        <div class="container">
          <div class="commitment-box reveal">
            <div class="commitment-header">
              <span class="commitment-badge">⚖️ Cam kết</span>
              <h3 class="commitment-title">Tuyên ngôn Liêm chính Học thuật</h3>
            </div>
            <p class="commitment-intro">
              Với tư cách là sinh viên Trường Đại học Công nghệ (UET) - ĐHQGHN, em xin cam kết thực hiện nghiêm chỉnh các nguyên tắc về đạo đức học thuật trong quá trình học tập, nghiên cứu và ứng dụng trí tuệ nhân tạo (AI):
            </p>
            <ul class="commitment-list">
              <li>
                <span class="commitment-bullet">1</span>
                <div>
                  <strong>Tính trung thực:</strong> Mọi kết quả bài làm, mã nguồn, nội dung báo cáo đều tự tay thực hiện hoặc đóng góp chủ yếu. Không sao chép nguyên văn, mua bán hay nhờ người khác làm hộ.
                </div>
              </li>
              <li>
                <span class="commitment-bullet">2</span>
                <div>
                  <strong>Minh bạch ứng dụng AI:</strong> Sử dụng AI như một trợ lý gợi ý ý tưởng và giải thích khái niệm. Luôn trích dẫn rõ ràng nguồn gốc các prompt, công cụ AI đã dùng và phần nội dung có sự hỗ trợ của máy tính.
                </div>
              </li>
              <li>
                <span class="commitment-bullet">3</span>
                <div>
                  <strong>Tư duy độc lập:</strong> Không phụ thuộc hoàn toàn vào AI. Luôn tự phân tích, suy nghĩ và tự kiểm chứng chéo thông tin do AI cung cấp bằng tài liệu gốc trước khi đưa vào bài tập.
                </div>
              </li>
              <li>
                <span class="commitment-bullet">4</span>
                <div>
                  <strong>Trách nhiệm số:</strong> Bảo vệ dữ liệu cá nhân, tuân thủ an toàn thông tin và không sử dụng AI để tạo ra các nội dung độc hại, sai lệch hoặc vi phạm pháp luật.
                </div>
              </li>
            </ul>
            <div class="commitment-signature">
              <div class="sig-line"></div>
              <p class="sig-title">Sinh viên thực hiện cam kết</p>
              <p class="sig-name">${PROFILE.name}</p>
              <p class="sig-date">Ngày ký: 09/06/2026</p>
            </div>
          </div>
        </div>
      </section>

      ${this.renderFooter()}
    `;
  }

  renderFooter() {
    return `
      <footer class="footer">
        <div class="container">
          <p>© 2026 <span class="text-gradient">${PROFILE.name} (${PROFILE.studentId})</span> · Môn học: ${COURSE.name}</p>
          <p style="font-size: var(--fs-xs); color: var(--text-muted); margin-top: 5px; font-family:var(--font-mono); letter-spacing: 0.5px;">Bản quyền thiết kế Digital Portfolio Chuyên nghiệp VNU · Điểm số mục tiêu: Xuất sắc (9.5+)</p>
        </div>
      </footer>
    `;
  }
}
