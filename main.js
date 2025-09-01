 const navMenu = document.getElementById('nav-menu'),
              navToggle = document.getElementById('nav-toggle'),
              navLinks = document.querySelectorAll('.nav__link');

        if(navToggle){
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('show');
            });
        }

        // Remove menu mobile when clicking on links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('show');
            });
        });

        // Scroll reveal animation
        const sr = ScrollReveal({
            origin: 'top',
            distance: '60px',
            duration: 1500,
            delay: 200,
            reset: true
        });

        sr.reveal('.home__data, .about__img, .skills__subtitle, .skills__text',{}); 
        sr.reveal('.home__social, .contact__button', {delay: 400}); 
        sr.reveal('.home__img', {delay: 500, origin: 'right'}); 
        sr.reveal('.about__subtitle, .about__text, .skills__img', {delay: 500, origin: 'left'});
        sr.reveal('.skills__data, .contact__input', {interval: 200});
        
        // Active link highlighting on scroll
        const sections = document.querySelectorAll('section[id]');
        
        function scrollActive() {
            const scrollY = window.pageYOffset;
            
            sections.forEach(section => {
                const sectionHeight = section.offsetHeight;
                const sectionTop = section.offsetTop - 50;
                const sectionId = section.getAttribute('id');
                
                if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link');
                } else {
                    document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link');
                }
            });
        }
        
        window.addEventListener('scroll', scrollActive);
