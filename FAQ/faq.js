var swiper = new Swiper('.swiper-container', {
  slidesPerView: 1,
  spaceBetween: 20,
  effect: 'fade',
  loop: true,
  speed: 300,
  mousewheel: {
    invert: false,
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  }
});
document.querySelectorAll(".faq-question").forEach(btn => {
  btn.addEventListener("click", () => {

    const answer = btn.nextElementSibling;

    if(answer.style.maxHeight){
      answer.style.maxHeight = null;
    }else{
      answer.style.maxHeight = answer.scrollHeight + "px";
    }

  });
});