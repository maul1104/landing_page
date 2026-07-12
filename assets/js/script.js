document.addEventListener('DOMContentLoaded', function () {
  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const backToTop = document.getElementById('backToTop');
  const currentYear = document.getElementById('currentYear');

  const navLinks = document.querySelectorAll('.nav-link');
  const statisticSection = document.querySelector('.statistics-section');
  const statisticNumbers = document.querySelectorAll('[data-target]');

  let statisticAnimated = false;

  /*
    |--------------------------------------------------------------------------
    | Navbar scroll
    |--------------------------------------------------------------------------
    */
  function handleNavbarScroll() {
    console.log('Posisi scroll:', window.scrollY);
    if (!header) {
      return;
    }

    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  /*
    |--------------------------------------------------------------------------
    | Tombol kembali ke atas
    |--------------------------------------------------------------------------
    */
  function handleBackToTop() {
    if (!backToTop) {
      return;
    }

    if (window.scrollY > 500) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }

  /*
    |--------------------------------------------------------------------------
    | Menu aktif
    |--------------------------------------------------------------------------
    */
  function setActiveNavigation() {
    const sections = document.querySelectorAll('main section[id]');
    const currentScroll = window.scrollY + 180;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (currentScroll >= sectionTop && currentScroll < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');

          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /*
    |--------------------------------------------------------------------------
    | Animasi statistik
    |--------------------------------------------------------------------------
    */
  function animateStatistic(element) {
    const target = Number(element.dataset.target);
    const duration = 1800;
    const startTime = performance.now();

    function updateNumber(currentTime) {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const value = Math.floor(progress * target);

      element.textContent = value.toLocaleString('id-ID');

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        element.textContent = target.toLocaleString('id-ID');
      }
    }

    requestAnimationFrame(updateNumber);
  }

  function runStatisticAnimation() {
    if (!statisticSection || statisticAnimated) {
      return;
    }

    const sectionPosition = statisticSection.getBoundingClientRect();

    if (sectionPosition.top < window.innerHeight - 120) {
      statisticNumbers.forEach(function (number) {
        animateStatistic(number);
      });

      statisticAnimated = true;
    }
  }

  /*
    |--------------------------------------------------------------------------
    | Semua proses ketika halaman di-scroll
    |--------------------------------------------------------------------------
    */
  function handleScroll() {
    handleNavbarScroll();
    handleBackToTop();
    setActiveNavigation();
    runStatisticAnimation();
  }

  /*
    |--------------------------------------------------------------------------
    | Menu mobile
    |--------------------------------------------------------------------------
    */
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      navMenu.classList.toggle('show');
      document.body.classList.toggle('menu-open');

      const menuIcon = menuToggle.querySelector('i');

      if (menuIcon) {
        if (navMenu.classList.contains('show')) {
          menuIcon.className = 'bx bx-x';
        } else {
          menuIcon.className = 'bx bx-menu';
        }
      }
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navMenu) {
        navMenu.classList.remove('show');
      }

      document.body.classList.remove('menu-open');

      if (menuToggle) {
        const menuIcon = menuToggle.querySelector('i');

        if (menuIcon) {
          menuIcon.className = 'bx bx-menu';
        }
      }
    });
  });

  /*
    |--------------------------------------------------------------------------
    | Tombol kembali ke atas
    |--------------------------------------------------------------------------
    */
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }

  /*
    |--------------------------------------------------------------------------
    | Tahun footer
    |--------------------------------------------------------------------------
    */
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  /*
    |--------------------------------------------------------------------------
    | Event utama
    |--------------------------------------------------------------------------
    */
  window.addEventListener('scroll', handleScroll, {
    passive: true,
  });

  window.addEventListener('load', handleScroll);

  handleScroll();
});
