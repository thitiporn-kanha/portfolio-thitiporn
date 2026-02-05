(function () {
  const hamburger = document.querySelector('[data-hamburger]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.getAttribute('data-open') === 'true';
      mobileMenu.setAttribute('data-open', String(!isOpen));
      hamburger.setAttribute('aria-expanded', String(!isOpen));
    });
  }

  // Close mobile menu on link click
  document.querySelectorAll('[data-mobile-menu] a[href^="#"]').forEach((a) => {
    a.addEventListener('click', () => {
      mobileMenu?.setAttribute('data-open', 'false');
      hamburger?.setAttribute('aria-expanded', 'false');
    });
  });

  const galleryData = {
    lms: [
      { src: 'assets/Sign%20In%20step%201.png', alt: 'Sign In step 1' },
      { src: 'assets/Sign%20In%20step%202.png', alt: 'Sign In step 2' },
      { src: 'assets/login.png', alt: 'login' },
      { src: 'assets/profile.png', alt: 'profile' },
      { src: 'assets/Edit%20profile.png', alt: 'Edit profile' },
      { src: 'assets/Home.png', alt: 'Home' }
    ],
    kqg: [
      { src: 'assets/godot1-cover.png', alt: 'Knight’s Quest gameplay screen 1' },
      { src: 'assets/godot2-cover.png', alt: 'Knight’s Quest gameplay screen 2' },
      { src: 'assets/godot3-cover.png', alt: 'Knight’s Quest gameplay screen 3' },
      { src: 'assets/godot4-cover.png', alt: 'Knight’s Quest gameplay screen 4' },
      { src: 'assets/godot5-cover.png', alt: 'Knight’s Quest gameplay screen 5' },
      { src: 'assets/godot6-cover.png', alt: 'Knight’s Quest gameplay screen 6' }
    ],
    rabbit: [
      { src: 'assets/constact/r01.png', alt: 'Rabbit Run screen 1' },
      { src: 'assets/constact/R02.png', alt: 'Rabbit Run screen 2' },
      { src: 'assets/constact/R03.png', alt: 'Rabbit Run screen 3' },
      { src: 'assets/constact/R04.png', alt: 'Rabbit Run screen 4' },
      { src: 'assets/constact/R06.png', alt: 'Rabbit Run screen 5' },
      { src: 'assets/constact/R07.png', alt: 'Rabbit Run screen 6' }
    ],
    'ucr-mobile': [
      { src: 'assets/UX/MBระบบทะเบียนนักศึกษา.png', alt: 'Mobile - ระบบทะเบียนนักศึกษา' },
      { src: 'assets/UX/MBแถบเมนู.png', alt: 'Mobile - แถบเมนู' },
      { src: 'assets/UX/MBลงทะเบียนเรียน%201.png', alt: 'Mobile - ลงทะเบียนเรียน 1' },
      { src: 'assets/UX/MBลงทะเบียนเรียน%202.png', alt: 'Mobile - ลงทะเบียนเรียน 2' },
      { src: 'assets/UX/MBลงทะเบียนเรียน%203.png', alt: 'Mobile - ลงทะเบียนเรียน 3' },
      { src: 'assets/UX/MBลงทะเบียนเรียน%204.png', alt: 'Mobile - ลงทะเบียนเรียน 4' },
      { src: 'assets/UX/MBลงทะเบียนเรียน%205.png', alt: 'Mobile - ลงทะเบียนเรียน 5' },
      { src: 'assets/UX/MBลงทะเบียนเรียน%206.png', alt: 'Mobile - ลงทะเบียนเรียน 6' },
      { src: 'assets/UX/MBลงทะเบียนเรียน%207.png', alt: 'Mobile - ลงทะเบียนเรียน 7' },
      { src: 'assets/UX/MBตารางเรียน.png', alt: 'Mobile - ตารางเรียน' },
      { src: 'assets/UX/MBข้อมูลนักศึกษา.png', alt: 'Mobile - ข้อมูลนักศึกษา' },
      { src: 'assets/UX/MBคำนวณเกรด.png', alt: 'Mobile - คำนวณเกรด' },
      { src: 'assets/UX/MBคำนวณเกรด%202.png', alt: 'Mobile - คำนวณเกรด 2' },
      { src: 'assets/UX/MBถอนรายวิชา1.png', alt: 'Mobile - ถอนรายวิชา 1' },
      { src: 'assets/UX/MBถอนรายวิชา2.png', alt: 'Mobile - ถอนรายวิชา 2' },
      { src: 'assets/UX/MBแผนการเรียน.png', alt: 'Mobile - แผนการเรียน' },
      { src: 'assets/UX/MBแผนการเรียน%202.png', alt: 'Mobile - แผนการเรียน 2' },
      { src: 'assets/UX/MBหลักสูตร.png', alt: 'Mobile - หลักสูตร' },
      { src: 'assets/UX/MBหลักสูตร%202.png', alt: 'Mobile - หลักสูตร 2' },
      { src: 'assets/UX/MBหลักสูตร%203.png', alt: 'Mobile - หลักสูตร 3' },
      { src: 'assets/UX/MBหลักสูตร%204.png', alt: 'Mobile - หลักสูตร 4' },
      { src: 'assets/UX/MBหลักสูตร%205.png', alt: 'Mobile - หลักสูตร 5' },
      { src: 'assets/UX/MBหลักสูตร%206.png', alt: 'Mobile - หลักสูตร 6' },
      { src: 'assets/UX/MBหลักสูตร%207.png', alt: 'Mobile - หลักสูตร 7' },
      { src: 'assets/UX/MBตรวจสอบจบ.png', alt: 'Mobile - ตรวจสอบจบ' },
      { src: 'assets/UX/MBออกจากระบบ.png', alt: 'Mobile - ออกจากระบบ' }
    ],
    'ucr-web': [
      { src: 'assets/UX2/%E0%B8%A5%E0%B8%87%E0%B8%97%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%201.png', alt: 'Website - ลงทะเบียนเรียน 1' },
      { src: 'assets/UX2/%E0%B8%A5%E0%B8%87%E0%B8%97%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%202.png', alt: 'Website - ลงทะเบียนเรียน 2' },
      { src: 'assets/UX2/%E0%B8%A5%E0%B8%87%E0%B8%97%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%203.png', alt: 'Website - ลงทะเบียนเรียน 3' },
      { src: 'assets/UX2/%E0%B8%A5%E0%B8%87%E0%B8%97%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%204.png', alt: 'Website - ลงทะเบียนเรียน 4' },
      { src: 'assets/UX2/%E0%B8%A5%E0%B8%87%E0%B8%97%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%205.png', alt: 'Website - ลงทะเบียนเรียน 5' },
      { src: 'assets/UX2/%E0%B8%A5%E0%B8%87%E0%B8%97%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%205.1.png', alt: 'Website - ลงทะเบียนเรียน 5.1' },
      { src: 'assets/UX2/%E0%B8%A5%E0%B8%87%E0%B8%97%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%206.png', alt: 'Website - ลงทะเบียนเรียน 6' },
      { src: 'assets/UX2/%E0%B8%A5%E0%B8%87%E0%B8%97%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%207.png', alt: 'Website - ลงทะเบียนเรียน 7' },
      { src: 'assets/UX2/%E0%B8%A5%E0%B8%87%E0%B8%97%E0%B8%B0%E0%B9%80%E0%B8%9A%E0%B8%B5%E0%B8%A2%E0%B8%99%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%208.png', alt: 'Website - ลงทะเบียนเรียน 8' },
      { src: 'assets/UX2/%E0%B8%95%E0%B8%B2%E0%B8%A3%E0%B8%B2%E0%B8%87%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99.png', alt: 'Website - ตารางเรียน' },
      { src: 'assets/UX2/%E0%B8%82%E0%B9%89%E0%B8%AD%E0%B8%A1%E0%B8%B9%E0%B8%A5%E0%B8%99%E0%B8%B1%E0%B8%81%E0%B8%A8%E0%B8%B6%E0%B8%81%E0%B8%A9%E0%B8%B2.png', alt: 'Website - ข้อมูลนักศึกษา' },
      { src: 'assets/UX2/%E0%B8%84%E0%B8%B3%E0%B8%99%E0%B8%A7%E0%B8%93%E0%B9%80%E0%B8%81%E0%B8%A3%E0%B8%94.png', alt: 'Website - คำนวณเกรด' },
      { src: 'assets/UX2/%E0%B8%84%E0%B8%B3%E0%B8%99%E0%B8%A7%E0%B8%93%E0%B9%80%E0%B8%81%E0%B8%A3%E0%B8%942.png', alt: 'Website - คำนวณเกรด 2' },
      { src: 'assets/UX2/%E0%B8%96%E0%B8%AD%E0%B8%99%E0%B8%A3%E0%B8%B2%E0%B8%A2%E0%B8%A7%E0%B8%B4%E0%B8%8A%E0%B8%B2.png', alt: 'Website - ถอนรายวิชา' },
      { src: 'assets/UX2/%E0%B9%81%E0%B8%9C%E0%B8%99%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99.png', alt: 'Website - แผนการเรียน' },
      { src: 'assets/UX2/%E0%B9%81%E0%B8%9C%E0%B8%99%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%A3%E0%B8%B5%E0%B8%A2%E0%B8%99%202.png', alt: 'Website - แผนการเรียน 2' },
      { src: 'assets/UX2/%E0%B8%AB%E0%B8%A5%E0%B8%B1%E0%B8%81%E0%B8%AA%E0%B8%B9%E0%B8%95%E0%B8%A3.png', alt: 'Website - หลักสูตร' },
      { src: 'assets/UX2/%E0%B9%83%E0%B8%9A%E0%B8%8A%E0%B8%B3%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%87%E0%B8%B4%E0%B8%99.png', alt: 'Website - ใบชำระเงิน' },
      { src: 'assets/UX2/%E0%B9%83%E0%B8%9A%E0%B8%8A%E0%B8%B3%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%87%E0%B8%B4%E0%B8%99(2).png', alt: 'Website - ใบชำระเงิน 2' },
      { src: 'assets/UX2/%E0%B9%83%E0%B8%9A%E0%B9%80%E0%B8%AA%E0%B8%A3%E0%B9%87%E0%B8%88%E0%B8%A3%E0%B8%B1%E0%B8%9A%E0%B9%80%E0%B8%87%E0%B8%B4%E0%B8%99.png', alt: 'Website - ใบเสร็จรับเงิน' },
      { src: 'assets/UX2/%E0%B9%83%E0%B8%9A%E0%B9%80%E0%B8%AA%E0%B8%A3%E0%B9%87%E0%B8%88%E0%B8%A3%E0%B8%B1%E0%B8%9A%E0%B9%80%E0%B8%87%E0%B8%B4%E0%B8%99(2).png', alt: 'Website - ใบเสร็จรับเงิน 2' },
      { src: 'assets/UX2/%E0%B8%95%E0%B8%A3%E0%B8%A7%E0%B8%88%E0%B8%AA%E0%B8%AD%E0%B8%9A%E0%B8%88%E0%B8%9A.png', alt: 'Website - ตรวจสอบจบ' },
      { src: 'assets/UX2/%E0%B8%AD%E0%B8%AD%E0%B8%81%E0%B8%88%E0%B8%B2%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B8%9A%E0%B8%9A.png', alt: 'Website - ออกจากระบบ' }
    ]
  };

  const modal = document.querySelector('[data-gallery-modal]');
  const modalImage = document.querySelector('[data-gallery-image]');
  const modalCount = document.querySelector('[data-gallery-count]');
  const closeButtons = document.querySelectorAll('[data-gallery-close]');
  const prevBtn = document.querySelector('[data-gallery-prev]');
  const nextBtn = document.querySelector('[data-gallery-next]');
  const galleryMedia = document.querySelector('.gallery-media');
  const choiceModal = document.querySelector('[data-choice-modal]');
  const choiceCloseButtons = document.querySelectorAll('[data-choice-close]');
  const choiceOpenButtons = document.querySelectorAll('[data-choice-open]');

  let currentGallery = [];
  let currentIndex = 0;

  const updateGallery = () => {
    if (!modalImage || !modalCount || currentGallery.length === 0) return;
    const item = currentGallery[currentIndex];
    modalImage.src = item.src;
    modalImage.alt = item.alt;
    modalCount.textContent = `${currentIndex + 1} / ${currentGallery.length}`;
    galleryMedia?.classList.remove('zoomed');
  };

  const openGallery = (key) => {
    const items = galleryData[key];
    if (!items || !modal) return;
    currentGallery = items;
    currentIndex = 0;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    updateGallery();
  };

  const openChoice = () => {
    if (!choiceModal) return;
    choiceModal.hidden = false;
    choiceModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  };

  const closeChoice = () => {
    if (!choiceModal) return;
    choiceModal.hidden = true;
    choiceModal.setAttribute('aria-hidden', 'true');
    if (modal?.hidden && videoModal?.hidden) {
      document.body.classList.remove('modal-open');
    }
  };

  const closeGallery = () => {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    galleryMedia?.classList.remove('zoomed');
  };

  galleryMedia?.addEventListener('click', () => {
    galleryMedia.classList.toggle('zoomed');
  });

  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-gallery]');
    if (!target) return;
    e.preventDefault();
    const key = target.getAttribute('data-gallery');
    if (!key) return;
    if (key === 'ucr') {
      openChoice();
      return;
    }
    openGallery(key);
  });

  choiceCloseButtons.forEach((btn) => btn.addEventListener('click', closeChoice));

  choiceOpenButtons.forEach((btn) =>
    btn.addEventListener('click', (e) => {
      const key = e.currentTarget.getAttribute('data-choice-open');
      closeChoice();
      if (key) openGallery(key);
    })
  );

  closeButtons.forEach((btn) => btn.addEventListener('click', closeGallery));

  prevBtn?.addEventListener('click', () => {
    if (currentGallery.length === 0) return;
    currentIndex = (currentIndex - 1 + currentGallery.length) % currentGallery.length;
    updateGallery();
  });

  nextBtn?.addEventListener('click', () => {
    if (currentGallery.length === 0) return;
    currentIndex = (currentIndex + 1) % currentGallery.length;
    updateGallery();
  });

  document.addEventListener('keydown', (e) => {
    if (modal?.hidden) return;
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowLeft') prevBtn?.click();
    if (e.key === 'ArrowRight') nextBtn?.click();
  });

  document.addEventListener('keydown', (e) => {
    if (choiceModal?.hidden) return;
    if (e.key === 'Escape') closeChoice();
  });

  const videoModal = document.querySelector('[data-video-modal]');
  const videoPlayer = document.querySelector('[data-video-player]');
  const videoCloseButtons = document.querySelectorAll('[data-video-close]');

  const openVideo = (src) => {
    if (!videoModal || !videoPlayer || !src) return;
    videoPlayer.src = src;
    videoModal.hidden = false;
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    videoPlayer.play().catch(() => {});
  };

  const closeVideo = () => {
    if (!videoModal || !videoPlayer) return;
    videoPlayer.pause();
    videoPlayer.removeAttribute('src');
    videoPlayer.load();
    videoModal.hidden = true;
    videoModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };

  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-video]');
    if (!target) return;
    e.preventDefault();
    const src = target.getAttribute('data-video');
    openVideo(src);
  });

  videoCloseButtons.forEach((btn) => btn.addEventListener('click', closeVideo));

  document.addEventListener('keydown', (e) => {
    if (videoModal?.hidden) return;
    if (e.key === 'Escape') closeVideo();
  });
})();
