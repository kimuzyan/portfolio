
const hamburgerBtn = document.querySelector('#hamburger-btn');
const navMenu = document.querySelector('.gnb');
const projectMenu = document.querySelector('.projects');
const projectToggle = document.querySelector('.projects > .toggle');

hamburgerBtn.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

const navLinks = document.querySelectorAll('.gnb a');

navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    if (link == projectToggle) {
      e.preventDefault();
      projectMenu.classList.toggle('open');
    } else {
      navMenu.classList.remove('open');
      projectMenu.classList.remove('open');
    }
  });
});

const closeTargets = document.querySelectorAll('main, footer');

closeTargets.forEach((target) => {
  target.addEventListener('click', () => {
    navMenu.classList.remove('open');
    projectMenu.classList.remove('open');
  });
});

$('.project-slider').bxSlider({
  auto: true,
  speed: 500
});

const abilityBox = document.querySelector('.ability-box');
const abilityItems = document.querySelectorAll('.ability-item');
const abilityImages = document.querySelectorAll('.ability-img div');

abilityItems.forEach((item) => {
  item.addEventListener('mouseenter', () => {
    abilityItems.forEach((otherItem) => {
      otherItem.classList.remove('active');
    });

    abilityImages.forEach((img) => {
      img.classList.remove('active');
    });

    abilityBox.classList.add('clicked');
    item.classList.add('active');
    document.querySelector('#' + item.dataset.img).classList.add('active');
  });
});

abilityBox.addEventListener('mouseleave', () => {
  abilityBox.classList.remove('clicked');
});

const tabButtons = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.panel');

tabButtons.forEach((button) => {
  button.addEventListener('click', () => {
    tabButtons.forEach((otherButton) => {
      otherButton.classList.remove('active');
    });

    tabPanels.forEach((panel) => {
      panel.classList.remove('active');
    });

    button.classList.add('active');
    document.querySelector('#' + button.dataset.tab).classList.add('active');
  });
});

const projectModal = document.querySelector('#modal');
const closeBtn = document.querySelector('.close');
const modalImage = document.querySelector('#m-img');
const modalImages = document.querySelectorAll('.modal-img');
const modalVideo = document.querySelector('#m-video');
const modalTitle = document.querySelector('#m-title');
const modalText = document.querySelector('#m-desc');

function openModal(slide) {
  if (slide.dataset.type == 'video') {
    modalImage.classList.remove('on');
    modalVideo.src = slide.dataset.video;
    modalVideo.classList.add('on');
  } else {
    modalVideo.classList.remove('on');

    modalImages.forEach((img) => {
      img.classList.remove('on');
    });

    modalImage.classList.add('on');
    document.querySelector('#' + slide.dataset.img).classList.add('on');
  }

  modalTitle.textContent = slide.dataset.title;
  modalText.innerHTML = slide.dataset.text;
  projectModal.classList.add('active');
}

function closeModal() {
  projectModal.classList.remove('active');
}

const projectSlides = document.querySelectorAll('.project-slide');

projectSlides.forEach((slide) => {
  slide.addEventListener('click', () => {
    openModal(slide);
  });
});

closeBtn.addEventListener('click', closeModal);

projectModal.addEventListener('click', (e) => {
  if (e.target == projectModal) {
    closeModal();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key == 'Escape') {
    closeModal();
    navMenu.classList.remove('open');
    projectMenu.classList.remove('open');
  }
});
