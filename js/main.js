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
    spinner(0);

    // Initiate WOW.js
    new WOW().init();

    // Sticky Navbar
    if (!$('body').hasClass('no-sticky')) {
        $(window).scroll(function () {
            if ($(this).scrollTop() > 45) {
                $('.navbar').addClass('sticky-top shadow-sm');
            } else {
                $('.navbar').removeClass('sticky-top shadow-sm');
            }
        });
    }

    // Hero Header carousel
    $(".header-carousel").owlCarousel({
        animateOut: 'fadeOut',
        items: 1,
        margin: 0,
        stagePadding: 0,
        autoplay: true,
        smartSpeed: 500,
        dots: true,
        loop: true,
        nav: true,
        navText: [
            '<i class="fas fa-angle-left"></i>',
            '<i class="fas fa-angle-right"></i>'
        ]
    });

    // Blog carousel
    $(".blog-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        center: true,
        dots: true,
        loop: true,
        margin: 25,
        nav: true,
        navText: [
            '<i class="fas fa-angle-left"></i>',
            '<i class="fas fa-angle-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0: { items: 1 },
            576: { items: 1 },
            768: { items: 2 },
            992: { items: 2 },
            1200: { items: 3 }
        }
    });

    // Testimonial carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        center: false,
        dots: true,
        loop: true,
        margin: 25,
        nav: true,
        navText: [
            '<i class="fas fa-angle-left"></i>',
            '<i class="fas fa-angle-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0: { items: 1 },
            576: { items: 1 },
            768: { items: 2 },
            992: { items: 2 },
            1200: { items: 3 }
        }
    });

    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 5,
        time: 2000
    });

    // Back to top button
    $(window).scroll(function () {
        // Get the bottom position of the hero section
        var heroBottom = $('.header-carousel').offset().top + $('.header-carousel').outerHeight();
        var scrollPos = $(this).scrollTop() + $(window).height()/10; // add a small offset for better UX
        if (scrollPos > heroBottom) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, 1500, 'easeInOutExpo');
        return false;
    });

    // ==========================
    // Video Lightbox
    // ==========================
    $(document).ready(function() {
        const lightbox = $('#videoLightbox');
        const video = $('#popupVideo');

        // Handle multiple watchVideoBtn buttons
        $('.watchVideoBtn').each(function() {
            $(this).on('click', function(e) {
                e.preventDefault();
                const videoSrc = $(this).data('video'); // get video path
                video.attr('src', videoSrc);
                lightbox.addClass('active');
                    if (!$('body').hasClass('no-scroll')) {
                        $('body').addClass('no-scroll');
                    }
                video[0].play();
            });
        });
        // Close button click
    $('.close-btn1').on('click', function() {
        video[0].pause();
        video[0].currentTime = 0;
        lightbox.removeClass('active');
        video.attr('src', '');
        $('body').removeClass('no-scroll');
    });

        // Close lightbox on click outside the video
        lightbox.on('click', function(e) {
            if (e.target === this) {
                video[0].pause();
                video[0].currentTime = 0;
                lightbox.removeClass('active');
                video.attr('src', '');
                    $('body').removeClass('no-scroll');
            }
        });

        // Close lightbox automatically when video ends
        video.on('ended', function() {
            lightbox.removeClass('active');
            video.attr('src', '');
                $('body').removeClass('no-scroll');
        });
    });

    $('.fb-btn').on('click', function(e) {
    e.preventDefault();

    var fbId = $(this).data('fb-id');
    var isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    var fbAppUrl = 'fb://profile/' + fbId;
    var fbWebUrl = 'https://web.facebook.com/profile.php?id=' + fbId;

    if (isMobile) {
        // Mobile: try app first, fallback to web
        window.location = fbAppUrl;
        setTimeout(function() {
            window.location = fbWebUrl;
        }, 500);
    } else {
        // Desktop: open web in new tab
        window.open(fbWebUrl, '_blank');
    }
});

})(jQuery);
