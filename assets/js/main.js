$(document).ready(function () {
  // ===== Preloader =====
  $(window).on("load", function () {
    $("#preloader").addClass("hidden");
  });
  // Fallback: hide preloader after 2s
  setTimeout(function () {
    $("#preloader").addClass("hidden");
  }, 2000);

  // ===== Navbar scroll effect =====
  $(window).on("scroll", function () {
    var scrollTop = $(this).scrollTop();
    if (scrollTop > 80) {
      $(".navbar-custom").addClass("scrolled");
      $("#backToTop").addClass("show");
    } else {
      $(".navbar-custom").removeClass("scrolled");
      $("#backToTop").removeClass("show");
    }

    // Active nav link on scroll
    $("section[id]").each(function () {
      var top = $(this).offset().top - 120;
      var bottom = top + $(this).outerHeight();
      if (scrollTop >= top && scrollTop < bottom) {
        var id = $(this).attr("id");
        $(".navbar-custom .nav-link").removeClass("active");
        $('.navbar-custom .nav-link[href="#' + id + '"]').addClass("active");
      }
    });
  });

  // ===== Smooth scroll for nav links =====
  $('a[href^="#"]').on("click", function (e) {
    e.preventDefault();
    var target = $(this).attr("href");
    if ($(target).length) {
      $("html, body").animate({ scrollTop: $(target).offset().top - 80 }, 800);
    }
    // Close mobile menu
    $(".navbar-collapse").collapse("hide");
  });

  // ===== Back to top =====
  $("#backToTop").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  // ===== Scroll animations =====
  function animateOnScroll() {
    $(".animate-on-scroll").each(function (i) {
      var elTop = $(this).offset().top;
      var winBottom = $(window).scrollTop() + $(window).height() - 60;
      if (elTop < winBottom && !$(this).hasClass("animated")) {
        var delay = $(this).data("delay") || 0;
        var el = $(this);
        setTimeout(function () {
          el.addClass("animated");
        }, delay);
      }
    });
  }
  $(window).on("scroll", animateOnScroll);
  animateOnScroll();

  // ===== Counter animation =====
  var counterDone = false;
  function animateCounters() {
    if (counterDone) return;
    var statsTop = $(".stats-section").offset().top;
    var winBottom = $(window).scrollTop() + $(window).height();
    if (winBottom > statsTop + 100) {
      counterDone = true;
      $(".counter").each(function () {
        var $el = $(this);
        var target = parseInt($el.data("target"));
        var suffix = $el.data("suffix") || "";
        $({ val: 0 }).animate(
          { val: target },
          {
            duration: 2000,
            easing: "swing",
            step: function () {
              $el.text(Math.floor(this.val) + suffix);
            },
            complete: function () {
              $el.text(target + suffix);
            },
          }
        );
      });
    }
  }
  $(window).on("scroll", animateCounters);

  // ===== Hero particles =====
  function createParticles() {
    var container = $(".hero-particles");
    for (var i = 0; i < 30; i++) {
      var size = Math.random() * 4 + 2;
      var particle = $("<div>", { class: "hero-particle" });
      particle.css({
        left: Math.random() * 100 + "%",
        top: Math.random() * 100 + "%",
        width: size + "px",
        height: size + "px",
        animationDelay: Math.random() * 6 + "s",
        animationDuration: Math.random() * 4 + 4 + "s",
      });
      container.append(particle);
    }
  }
  createParticles();

  // ===== Contact form =====
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var $btn = $(this).find(".btn-submit");
    $btn.html('<i class="fas fa-spinner fa-spin"></i> Sending...');
    setTimeout(function () {
      $btn.html('<i class="fas fa-check"></i> Message Sent!');
      $btn.css("background", "linear-gradient(135deg, #10b981, #059669)");
      $("#contactForm")[0].reset();
      setTimeout(function () {
        $btn.html('<i class="fas fa-paper-plane"></i> Send Message');
        $btn.css("background", "");
      }, 3000);
    }, 1500);
  });

  // ===== Product filter (optional future) =====
  $('[data-filter]').on('click', function () {
    var filter = $(this).data('filter');
    $('[data-filter]').removeClass('active');
    $(this).addClass('active');
    if (filter === 'all') {
      $('.product-card').parent().fadeIn(400);
    } else {
      $('.product-card').parent().fadeOut(200).filter('[data-category="' + filter + '"]').fadeIn(400);
    }
  });
});
