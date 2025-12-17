// Close button
$(document).ready(function () {
  $(".button_close").click(function () {
    $(".flexcontainer").slideUp(200);
  });
});



// Menu Bar
function openMenu() {
  document.getElementById('fullscreenMenu').style.display = 'flex';
}

function closeMenu() {
  document.getElementById('fullscreenMenu').style.display = 'none';
}

// Opens the search menu
function openSearchMenu() {
  document.getElementById('searchBox').style.display = 'flex';
  let search_icon = document.getElementById("search-icon");
  search_icon.classList.add("bi-x-lg");
  search_icon.classList.remove("bi-search");
}

// Closes the search menu
function closeSearchMenu() {
  document.getElementById('searchBox').style.display = 'none';
  let search_icon = document.getElementById("search-icon");
  search_icon.classList.remove("bi-x-lg");
  search_icon.classList.add("bi-search");
}

// Toggle behavior for search icon
document.addEventListener("DOMContentLoaded", function () {
  let search_icon = document.getElementById("search-icon");

  search_icon.addEventListener('click', function () {
    if (search_icon.classList.contains("bi-x-lg")) {
      closeSearchMenu();
    } else {
      openSearchMenu();
    }
  });
});


document.addEventListener("DOMContentLoaded", function () {
  const slideContents = document.querySelectorAll('.slide-content');
  const nextBtn = document.querySelector('.swiper-button-next');
  const prevBtn = document.querySelector('.swiper-button-prev');

  function animateContent() {
    slideContents.forEach(content => content.classList.remove('popup'));
    const activeSlide = document.querySelector('.swiper-slide-active');
    if (!activeSlide) return;
    const activeContent = activeSlide.querySelector('.slide-content');
    if (activeContent) {
      void activeContent.offsetWidth;  // Trigger reflow to restart animation
      activeContent.classList.add('popup');
    }
  }

  // Animate on next button click
  nextBtn.addEventListener('click', () => {
    setTimeout(animateContent, 300);
  });

  // Animate on prev button click
  prevBtn.addEventListener('click', () => {
    setTimeout(animateContent, 300);
  });

  // Animate on initial load
  animateContent();
});


