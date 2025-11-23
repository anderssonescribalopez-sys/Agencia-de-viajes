$(document).ready(function(){

  let slides = $('.banner-img');
  let index = 0;

  function showSlide(i){
    slides.removeClass('active');
    slides.eq(i).addClass('active');
  }

  setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
  }, 3000);

  $('#contact-form').on('submit', function(e){
    e.preventDefault();
    alert('Gracias por contactarnos. Te responderemos pronto.');
    this.reset();
  });

  $('#year').text(new Date().getFullYear());

});
