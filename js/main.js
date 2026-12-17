(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    // Aparición al hacer scroll: usa las clases de animate.css que ya tiene el HTML
    // (wow fadeInUp, data-wow-delay). Reemplaza a wow.js, cuyo CDN dejó de existir.
    (function () {
        var boxes = Array.prototype.slice.call(document.querySelectorAll('.wow'));
        var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!boxes.length || reduce || !('IntersectionObserver' in window)) {
            return;
        }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) {
                    return;
                }
                var box = entry.target;
                var delay = box.getAttribute('data-wow-delay');
                if (delay) {
                    box.style.animationDelay = delay;
                }
                box.style.visibility = 'visible';
                box.classList.add('animated');
                observer.unobserve(box);
            });
        }, { rootMargin: '0px 0px -10% 0px' });
        boxes.forEach(function (box) {
            box.style.visibility = 'hidden';
            observer.observe(box);
        });
    })();

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });

    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: false,
        loop: true,
        nav: true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });
    
    $('.navbar-nav .nav-link').on('click', function () {
        var navbarCollapse = $('#navbarCollapse');
        if (navbarCollapse.hasClass('show')) {
            navbarCollapse.removeClass('show');
        }
    });

})(jQuery);
