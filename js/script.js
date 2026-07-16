/* ==========================================
   SUKH PALACE HOTEL
   SCRIPT.JS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // MOBILE MENU TOGGLE
    // ==========================================
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinksContainer = document.querySelector(".nav-links");

    if (mobileMenu && navLinksContainer) {
        mobileMenu.addEventListener("click", () => {
            navLinksContainer.classList.toggle("active");
            mobileMenu.classList.toggle("open");
        });

        // Close mobile menu after clicking a link
        document.querySelectorAll(".nav-links a").forEach(link => {
            link.addEventListener("click", () => {
                navLinksContainer.classList.remove("active");
                mobileMenu.classList.remove("open");
            });
        });
    }

    // ==========================================
    // HERO IMAGE SLIDER
    // ==========================================
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;

    function changeSlide() {
        if (slides.length === 0) return;
        
        slides[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add("active");
    }

    if (slides.length > 0) {
        setInterval(changeSlide, 5000);
    }

    // ==========================================
    // STICKY HEADER ON SCROLL
    // ==========================================
    const header = document.querySelector(".main-header");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 80) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // ==========================================
    // ACTIVE NAVIGATION ON SCROLL
    // ==========================================
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".nav-links a");

    window.addEventListener("scroll", () => {
        let current = "";
        const scrollPosition = window.scrollY;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute("id");
            }
        });

        navItems.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });
    });

    // ==========================================
    // BOOKING FORM MESSAGE
    // ==========================================
    const bookingForm = document.querySelector(".booking-form");
    if (bookingForm) {
        bookingForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you for your enquiry! Our team will contact you shortly.");
        });
    }

    // ==========================================
    // CONTACT FORM MESSAGE
    // ==========================================
    const contactForm = document.querySelector(".contact-form form");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            alert("Thank you for contacting Sukh Palace Hotel. We will get back to you soon.");
            contactForm.reset();
        });
    }

    // ==========================================
    // SCROLL REVEAL ANIMATION
    // ==========================================
    const revealElements = document.querySelectorAll(
        ".room-card, .amenity-card, .testimonial-card, .stat-box, .gallery-item"
    );

    // Initial setups for transitions
    revealElements.forEach(element => {
        element.style.opacity = "0";
        element.style.transform = "translateY(40px)";
        element.style.transition = "0.6s ease";
    });

    function reveal() {
        revealElements.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;

            if (elementTop < windowHeight - 80) {
                element.style.opacity = "1";
                element.style.transform = "translateY(0)";
            }
        });
    }

    // Run once on load to show elements already in view
    reveal();
    window.addEventListener("scroll", reveal);

    // ==========================================
    // WHATSAPP REDIRECTION HACK
    // ==========================================
    const whatsappBtn = document.querySelector('.whatsapp-float');
    
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            const phoneNumber = "919589143919";
            const message = encodeURIComponent("Hello! I would like to enquire about room availability at Sukh Palace Hotel.");
            
            // Modern device checking pattern
            const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            
            if (isMobile) {
                this.href = `whatsapp://send?phone=${phoneNumber}&text=${message}`;
            } else {
                this.href = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
            }
        });
    }
});