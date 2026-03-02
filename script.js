// Simple alert to test if JS is working
console.log("Holi Website Loaded!");

// Navbar scroll effect - add 'scrolled' class when scrolling
window.onscroll = function() {
    var nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
};

// Mobile menu button click
var menuBtn = document.querySelector('.menu-btn');
var navLinks = document.querySelector('.nav-links');

menuBtn.onclick = function() {
    navLinks.classList.toggle('active');
};

// Smooth scroll for all links
var links = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < links.length; i++) {
    links[i].onclick = function(e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    };
}

// Simple counter animation
var counters = document.querySelectorAll('.stat-box .number');
for (var i = 0; i < counters.length; i++) {
    var count = counters[i];
    var target = parseInt(count.getAttribute('data-count'));
    var current = 0;
    var increment = target / 50;
    
    var timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        count.innerHTML = current + '+';
    }, 30);
}

// Gallery image click
var galleryItems = document.querySelectorAll('.gallery-item');
for (var i = 0; i < galleryItems.length; i++) {
    galleryItems[i].onclick = function() {
        var img = this.querySelector('img');
        alert('Image: ' + img.alt);
    };
}

// Video card click
var videoCards = document.querySelectorAll('.video-card');
for (var i = 0; i < videoCards.length; i++) {
    videoCards[i].onclick = function() {
        alert('Video player would open here!');
    };
}

// Remove preloader
setTimeout(function() {
    var preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.display = 'none';
    }
}, 1000);