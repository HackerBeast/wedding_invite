(() => {
  const html = document.documentElement;
  const englishButton = document.getElementById('lang-en');
  const marathiButton = document.getElementById('lang-mr');
  const languageStatus = document.getElementById('language-status');
  const translatable = document.querySelectorAll('[data-en][data-mr]');
  const translatableAlt = document.querySelectorAll('[data-alt-en][data-alt-mr]');
  const translatableAria = document.querySelectorAll('[data-aria-en][data-aria-mr]');

  function setLanguage(language) {
    const isMarathi = language === 'mr';
    html.lang = isMarathi ? 'mr' : 'en';
    document.title = isMarathi
      ? 'वरुण आणि स्नेहल | विवाह निमंत्रण'
      : 'Varun & Snehal | Wedding Invitation';

    translatable.forEach((element) => {
      element.textContent = isMarathi ? element.dataset.mr : element.dataset.en;
    });
    translatableAlt.forEach((element) => {
      element.setAttribute('alt', isMarathi ? element.dataset.altMr : element.dataset.altEn);
    });
    translatableAria.forEach((element) => {
      element.setAttribute('aria-label', isMarathi ? element.dataset.ariaMr : element.dataset.ariaEn);
    });

    englishButton.classList.toggle('is-active', !isMarathi);
    marathiButton.classList.toggle('is-active', isMarathi);
    englishButton.setAttribute('aria-pressed', String(!isMarathi));
    marathiButton.setAttribute('aria-pressed', String(isMarathi));
    languageStatus.textContent = isMarathi ? 'मराठी भाषा निवडली' : 'English language selected';
    if (glimpseSlides.length) updateSlideAccessibility(currentSlide, false);
  }

  englishButton.addEventListener('click', () => setLanguage('en'));
  marathiButton.addEventListener('click', () => setLanguage('mr'));

  // Five-photo glimpse carousel. Native horizontal scrolling remains available as a fallback.
  const carousel = document.getElementById('glimpse-carousel');
  const viewport = carousel?.querySelector('.carousel-viewport');
  const track = document.getElementById('glimpse-track');
  const glimpseSlides = track ? Array.from(track.querySelectorAll('.gallery-slide')) : [];
  const dots = carousel ? Array.from(carousel.querySelectorAll('.carousel-dot')) : [];
  const previousButton = document.getElementById('glimpse-prev');
  const nextButton = document.getElementById('glimpse-next');
  const currentCounter = document.getElementById('glimpse-current');
  const carouselStatus = document.getElementById('glimpse-status');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentSlide = 0;

  function updateSlideAccessibility(index, announce = true) {
    currentSlide = index;
    const marathi = html.lang === 'mr';
    const numberFormatter = new Intl.NumberFormat(marathi ? 'mr-IN' : 'en-IN');

    glimpseSlides.forEach((slide, slideIndex) => {
      const active = slideIndex === index;
      slide.setAttribute('aria-hidden', String(!active));
      slide.setAttribute('aria-label', marathi
        ? `छायाचित्र ${numberFormatter.format(slideIndex + 1)} पैकी ${numberFormatter.format(glimpseSlides.length)}`
        : `Photo ${slideIndex + 1} of ${glimpseSlides.length}`);
    });

    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === index;
      dot.classList.toggle('is-current', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });

    if (currentCounter) currentCounter.textContent = numberFormatter.format(index + 1).padStart(2, marathi ? '०' : '0');
    if (carouselStatus && announce) {
      carouselStatus.textContent = marathi
        ? `छायाचित्र ${numberFormatter.format(index + 1)} पैकी ${numberFormatter.format(glimpseSlides.length)}`
        : `Photo ${index + 1} of ${glimpseSlides.length}`;
    }
  }

  function goToSlide(index, announce = true) {
    if (!glimpseSlides.length || !viewport || !track) return;
    const nextIndex = (index + glimpseSlides.length) % glimpseSlides.length;
    updateSlideAccessibility(nextIndex, announce);
    track.style.transform = `translateX(-${nextIndex * viewport.clientWidth}px)`;
  }

  if (carousel && viewport && track && glimpseSlides.length) {
    carousel.classList.add('carousel-enhanced');
    updateSlideAccessibility(0, false);
    window.addEventListener('resize', () => goToSlide(currentSlide, false));

    previousButton?.addEventListener('click', () => goToSlide(currentSlide - 1));
    nextButton?.addEventListener('click', () => goToSlide(currentSlide + 1));
    dots.forEach((dot, index) => dot.addEventListener('click', () => goToSlide(index)));

    carousel.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToSlide(currentSlide - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToSlide(currentSlide + 1);
      }
    });

    // A short horizontal swipe changes the slide; vertical page scrolling is unaffected.
    let touchStartX = 0;
    let touchStartY = 0;
    viewport.addEventListener('touchstart', (event) => {
      const touch = event.changedTouches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
    }, { passive: true });
    viewport.addEventListener('touchend', (event) => {
      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - touchStartX;
      const deltaY = touch.clientY - touchStartY;
      if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
        goToSlide(currentSlide + (deltaX < 0 ? 1 : -1));
      }
    }, { passive: true });
  }
// Apply English translations on the initial page load.
setLanguage('en');
  // Keep motion progressive: content remains visible if this script or the observer fails.
  const revealItems = document.querySelectorAll('.reveal');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    try {
      const observer = new IntersectionObserver((entries, instance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            instance.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });
      document.body.classList.add('motion-ready');
      revealItems.forEach((item) => observer.observe(item));
    } catch (error) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
    }
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();
