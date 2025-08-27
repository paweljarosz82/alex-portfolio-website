// Load header from external file
async function getHeaderAndFooter() {
    const responseHeader = await fetch('/alex-portfolio-website/sections/header.html');
    if (!responseHeader.ok) throw new Error('Failed to load header');
    const dataHeader = await responseHeader.text();
    const containerHeader = document.getElementById('header-container');
    if (containerHeader) containerHeader.innerHTML = dataHeader;

    const responseFooter = await fetch('/alex-portfolio-website/sections/footer.html');
    if (!responseFooter.ok) throw new Error('Failed to load footer');
    const dataFooter = await responseFooter.text();
    const containerFooter = document.getElementById('footer-container');
    if (containerFooter) containerFooter.innerHTML = dataFooter;
}

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for internal links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // Animation on scroll
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const options = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Form validation for contact form
    const contactForm = document.querySelector('#contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const name = this.querySelector('input[name="name"]').value;
            const email = this.querySelector('input[name="email"]').value;
            const message = this.querySelector('textarea[name="message"]').value;

            if (!name || !email || !message) {
                e.preventDefault();
                alert('Please fill in all fields.');
            }
        });
    }
});