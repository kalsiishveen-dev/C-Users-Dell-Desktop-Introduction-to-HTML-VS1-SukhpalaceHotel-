/* ==========================================
   SUKH PALACE HOTEL
   SCRIPT.JS
========================================== */


/* ==========================================
   MOBILE MENU TOGGLE
========================================== */


const mobileMenu = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");


mobileMenu.addEventListener("click",()=>{


    navLinks.classList.toggle("active");

    mobileMenu.classList.toggle("open");


});



/* CLOSE MOBILE MENU AFTER CLICK */

document.querySelectorAll(".nav-links a").forEach(link=>{


    link.addEventListener("click",()=>{


        navLinks.classList.remove("active");


    });


});





/* ==========================================
   HERO IMAGE SLIDER
========================================== */


const slides = document.querySelectorAll(".slide");


let currentSlide = 0;



function changeSlide(){


    slides[currentSlide].classList.remove("active");


    currentSlide++;


    if(currentSlide >= slides.length){

        currentSlide = 0;

    }


    slides[currentSlide].classList.add("active");


}



setInterval(changeSlide,5000);





/* ==========================================
   STICKY HEADER ON SCROLL
========================================== */


const header = document.querySelector(".main-header");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 80){


        header.classList.add("scrolled");


    }

    else{


        header.classList.remove("scrolled");


    }


});





/* ==========================================
   ACTIVE NAVIGATION ON SCROLL
========================================== */


const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");



window.addEventListener("scroll",()=>{


    let current="";


    sections.forEach(section=>{


        const sectionTop = section.offsetTop - 120;


        const sectionHeight = section.clientHeight;



        if(scrollY >= sectionTop && scrollY < sectionTop + sectionHeight){


            current = section.getAttribute("id");


        }


    });



    navItems.forEach(link=>{


        link.classList.remove("active");



        if(link.getAttribute("href") === "#" + current){


            link.classList.add("active");


        }


    });



});





/* ==========================================
   BOOKING FORM MESSAGE
========================================== */


const bookingForm = document.querySelector(".booking-form");


if(bookingForm){


bookingForm.addEventListener("submit",(e)=>{


    e.preventDefault();


    alert(
        "Thank you for your enquiry! Our team will contact you shortly."
    );


});


}





/* ==========================================
   CONTACT FORM MESSAGE
========================================== */


const contactForm = document.querySelector(".contact-form form");



if(contactForm){


contactForm.addEventListener("submit",(e)=>{


    e.preventDefault();


    alert(
        "Thank you for contacting Sukh Palace Hotel. We will get back to you soon."
    );


    contactForm.reset();


});


}





/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */


const revealElements = document.querySelectorAll(
    ".room-card, .amenity-card, .testimonial-card, .stat-box, .gallery-item"
);



function reveal(){


    revealElements.forEach(element=>{


        const windowHeight = window.innerHeight;


        const elementTop = element.getBoundingClientRect().top;



        if(elementTop < windowHeight - 80){


            element.style.opacity="1";

            element.style.transform="translateY(0)";


        }


    });


}



reveal();



window.addEventListener("scroll",reveal);





/* ==========================================
   INITIAL ANIMATION SETTINGS
========================================== */


revealElements.forEach(element=>{


    element.style.opacity="0";

    element.style.transform="translateY(40px)";

    element.style.transition="0.6s ease";

document.addEventListener('DOMContentLoaded', () => {
    const whatsappBtn = document.querySelector('.whatsapp-float');
    
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            const phoneNumber = "919589143919";
            const message = encodeURIComponent("Hello! I would like to enquire about room availability at Sukh Palace Hotel.");
            
            // Detect if the user is on a mobile device
            const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            
            if (isMobile) {
                // Uses the direct app protocol for a seamless mobile launch
                this.href = `whatsapp://send?phone=${phoneNumber}&text=${message}`;
            } else {
                // Uses the web/desktop portal for computers
                this.href = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${message}`;
            }
        });
    }
});
});
