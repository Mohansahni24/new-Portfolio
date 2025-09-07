window.addEventListener('scroll', function() {
    if (window.scrollY > 40) {
      document.body.classList.add('scrolled');
    } else {
      document.body.classList.remove('scrolled');
    }
  });

  $(function(){
    $('.btn-trigger').on('click', function() {
      $(this).toggleClass('active');
      return false;
    });
  });


$(document).ready(function() {
  $('.hamburger-menu').on('click touchstart', function(e) {
    e.preventDefault();
    e.stopPropagation();
    $('body').toggleClass('mobile-open');
  });
});










 


  $(function(){
    $('.mobile-menu-overlay').on('click', function() {
      document.body.classList.remove('mobile-open');
      document.querySelector('.btn-trigger.hamburger-menu').classList.remove('active');
      return false;
    });
  });



 $(function(){
    $('.mobile-menu-wrapper ul li a').on('click', function() {
      document.body.classList.remove('mobile-open');
      document.querySelector('.btn-trigger.hamburger-menu').classList.remove('active');

      return false;
    });
  });

  



  