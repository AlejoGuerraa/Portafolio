const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');
const canvas = document.getElementById('background-canvas');

function toggleMobileNav() {
  mobileNav.classList.toggle('active');
  menuToggle.classList.toggle('active');
  const isExpanded = mobileNav.classList.contains('active');
  menuToggle.setAttribute('aria-expanded', String(isExpanded));
}

function closeMobileNav() {
  mobileNav.classList.remove('active');
  menuToggle.classList.remove('active');
  menuToggle.setAttribute('aria-expanded', 'false');
}

function updateNavHighlight() {
  const scrollPosition = window.scrollY + window.innerHeight * 0.33;
  const sections = document.querySelectorAll('main section');

  sections.forEach((section) => {
    const top = section.getBoundingClientRect().top + window.scrollY;
    const bottom = top + section.offsetHeight;
    const id = section.id;
    const links = document.querySelectorAll(`.nav-links a[href="#${id}"], .mobile-nav a[href="#${id}"]`);
    links.forEach((link) => {
      if (scrollPosition >= top && scrollPosition < bottom) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  });
}

function generateHighlightedCode() {
  const codeLines = document.getElementById('code-lines');
  
  const htmlContent = [
    { indent: 0, html: '<span class=\"tag-bracket\">&lt;</span><span class=\"tag\">section</span> <span class=\"attr-name\">className</span><span class=\"tag-bracket\">=\"</span><span class=\"attr-value\">about-me</span><span class=\"tag-bracket\">\"&gt;</span>' },
    { indent: 1, html: '<span class=\"tag-bracket\">&lt;</span><span class=\"tag\">h2</span><span class=\"tag-bracket\">&gt;</span><span class=\"text-content\">Sobre mí</span><span class=\"tag-bracket\">&lt;/</span><span class=\"tag\">h2</span><span class=\"tag-bracket\">&gt;</span>' },
    { indent: 1, html: '<span class=\"tag-bracket\">&lt;</span><span class=\"tag\">p</span><span class=\"tag-bracket\">&gt;</span>' },
    { indent: 2, html: '<span class=\"text-content\">Hola, soy </span><span class=\"tag-bracket\">&lt;</span><span class=\"tag\">span</span> <span class=\"attr-name\">className</span><span class=\"tag-bracket\">=\"</span><span class=\"attr-value\">highlight</span><span class=\"tag-bracket\">\"&gt;</span><span class=\"highlight\">Alejo Guerra</span><span class=\"tag-bracket\">&lt;/</span><span class=\"tag\">span</span><span class=\"tag-bracket\">&gt;</span><span class=\"text-content\">.</span>' },
    { indent: 2, html: '<span class=\"text-content\">Tengo 18 años y actualmente estudio Ingeniería en Informática.</span>' },
    { indent: 1, html: '<span class=\"tag-bracket\">&lt;/</span><span class=\"tag\">p</span><span class=\"tag-bracket\">&gt;</span>' },
    { indent: 1, html: '<span class=\"tag-bracket\">&lt;</span><span class=\"tag\">ul</span><span class=\"tag-bracket\">&gt;</span>' },
    { indent: 2, html: '<span class=\"tag-bracket\">&lt;</span><span class=\"tag\">li</span><span class=\"tag-bracket\">&gt;</span><span class=\"text-content\">Me gusta crear cosas, resolver problemas y</span>' },
    { indent: 3, html: '<span class=\"text-content\">entender cómo funcionan los sistemas.</span><span class=\"tag-bracket\">&lt;/</span><span class=\"tag\">li</span><span class=\"tag-bracket\">&gt;</span>' },
    { indent: 2, html: '<span class=\"tag-bracket\">&lt;</span><span class=\"tag\">li</span><span class=\"tag-bracket\">&gt;</span><span class=\"text-content\">Tengo interés en trabajar en proyectos que tengan</span>' },
    { indent: 3, html: '<span class=\"text-content\">utilidad real y que representen un desafío.</span><span class=\"tag-bracket\">&lt;/</span><span class=\"tag\">li</span><span class=\"tag-bracket\">&gt;</span>' },
    { indent: 1, html: '<span class=\"tag-bracket\">&lt;/</span><span class=\"tag\">ul</span><span class=\"tag-bracket\">&gt;</span>' },
    { indent: 0, html: '<span class=\"tag-bracket\">&lt;/</span><span class=\"tag\">section</span><span class=\"tag-bracket\">&gt;</span>' }
  ];

  const indentStr = '&nbsp;&nbsp;&nbsp;&nbsp;';
  
  const codeHTML = htmlContent.map((line, idx) => {
    const lineNum = idx + 1;
    const indent = indentStr.repeat(line.indent);
    return `<div class=\"code-line\"><span class=\"line-number\">${lineNum}</span><span class=\"line-content\">${indent}${line.html}</span></div>`;
  }).join('');

  codeLines.innerHTML = codeHTML;
}

function typeAboutCode() {
  generateHighlightedCode();
}

function initCanvasBackground() {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const lines = [];
  const lineCount = 24;
  let width = window.innerWidth;
  let height = window.innerHeight;
  canvas.width = width;
  canvas.height = height;

  const createLines = () => {
    lines.length = 0;
    for (let i = 0; i < lineCount; i += 1) {
      lines.push({
        x1: Math.random() * width,
        y1: Math.random() * height,
        x2: Math.random() * width,
        y2: Math.random() * height,
        baseAlpha: 0.08 + Math.random() * 0.15,
      });
    }
  };

  const resize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    createLines();
  };

  window.addEventListener('resize', resize);

  let cursor = { x: width / 2, y: height / 2 };
  window.addEventListener('mousemove', (event) => {
    cursor = { x: event.clientX, y: event.clientY };
  });

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    lines.forEach((line) => {
      const distance = Math.min(
        Math.hypot((line.x1 + line.x2) / 2 - cursor.x, (line.y1 + line.y2) / 2 - cursor.y),
        260
      );
      const glow = 1 - distance / 260;
      const alpha = line.baseAlpha + glow * 0.18;
      ctx.strokeStyle = `rgba(255,255,255,${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(line.x1, line.y1);
      ctx.lineTo(line.x2, line.y2);
      ctx.stroke();

      const midX = (line.x1 + line.x2) / 2;
      const midY = (line.y1 + line.y2) / 2;
      ctx.fillStyle = `rgba(255,255,255,${alpha * 0.4})`;
      ctx.beginPath();
      ctx.arc(midX, midY, 1.4 + glow * 1.5, 0, Math.PI * 2);
      ctx.fill();
    });
    window.requestAnimationFrame(draw);
  };

  createLines();
  draw();
}

function initNavLinks() {
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const sectionId = link.getAttribute('href')?.slice(1);
      const getSection = () => sectionId ? document.getElementById(sectionId) : null;
      const scrollToSection = (section) => {
        const headerHeight = document.querySelector('.site-header')?.offsetHeight ?? 0;
        const top = section.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      };
      const section = getSection();

      if (section) {
        event.preventDefault();
        scrollToSection(section);
      } else if (sectionId) {
        event.preventDefault();
        window.location.hash = '/';

        const scrollAfterHomeLoads = (attempt = 0) => {
          const homeSection = getSection();
          if (homeSection) {
            scrollToSection(homeSection);
          } else if (attempt < 10) {
            window.requestAnimationFrame(() => scrollAfterHomeLoads(attempt + 1));
          }
        };

        window.requestAnimationFrame(() => scrollAfterHomeLoads());
      }

      closeMobileNav();
    });
  });
}

function init() {
  menuToggle?.addEventListener('click', toggleMobileNav);
  window.addEventListener('scroll', updateNavHighlight);
  updateNavHighlight();
  typeAboutCode();
  initNavLinks();
  initCanvasBackground();
}

init();
