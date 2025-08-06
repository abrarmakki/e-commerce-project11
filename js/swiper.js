
var swiper = new Swiper(".slide_swp", {
    pagination: {
      el: ".swiper-pagination",
      dynamicBullests:true,
      clickable:true
    },
    autoplay:{
        delay:3500,
    },
    loop:true
  });


// swiper slide prodect



var swiper = new Swiper(".slide_prodect", {
    slidesPerView: 5,
    spaceBetween: 20,
    
    autoplay:{
        delay:3500,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    loop:true
  });


