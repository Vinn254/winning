(function () {
    'use strict';

    const headerTarget = document.querySelector('[data-site-header]');
    const footerTarget = document.querySelector('[data-site-footer]');
    const currentPage = document.body.dataset.page || '';

    if (headerTarget) {
        headerTarget.innerHTML = `
            <nav class="navbar" id="navbar">
                <div class="container">
                    <a href="index.html" class="logo" aria-label="Winning Creative home">
                        <img src="logo.jpeg" alt="" class="logo-img">
                        <span class="logo-text">WINNING CREATIVE</span>
                    </a>
                    <button class="menu-toggle" id="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false">
                        <span class="bar"></span><span class="bar"></span><span class="bar"></span>
                    </button>
                    <ul class="nav-menu" id="nav-menu">
                        <li><a href="index.html" class="nav-link" data-nav="home">Home</a></li>
                        <li><a href="about.html" class="nav-link" data-nav="about">About</a></li>
                        <li><a href="services.html" class="nav-link" data-nav="services">Services</a></li>
                        <li><a href="projects.html" class="nav-link" data-nav="projects">Projects</a></li>
                        <li><a href="team.html" class="nav-link" data-nav="team">Team</a></li>
                        <li><a href="testimonials.html" class="nav-link" data-nav="testimonials">Testimonials</a></li>
                        <li><a href="updates.html" class="nav-link" data-nav="updates">Updates</a></li>
                        <li><a href="contact.html" class="nav-link" data-nav="contact">Contact</a></li>
                    </ul>
                </div>
            </nav>`;

        const activePage = currentPage === 'project' ? 'projects' : currentPage;
        const activeLink = headerTarget.querySelector('[data-nav="' + activePage + '"]');
        if (activeLink) activeLink.classList.add('active');

        const navbar = headerTarget.querySelector('#navbar');
        const toggle = headerTarget.querySelector('#menu-toggle');
        const menu = headerTarget.querySelector('#nav-menu');
        window.addEventListener('scroll', function () {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
        });
        toggle.addEventListener('click', function () {
            const isOpen = menu.classList.toggle('active');
            toggle.classList.toggle('active', isOpen);
            toggle.setAttribute('aria-expanded', String(isOpen));
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
        menu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                menu.classList.remove('active');
                toggle.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });
    }

    if (footerTarget) {
        footerTarget.innerHTML = `
            <footer class="footer">
                <div class="container">
                    <div class="footer-grid">
                        <div class="footer-brand">
                            <a href="index.html" class="logo"><img src="logo.jpeg" alt="" class="logo-img"><span class="logo-text">WINNING CREATIVE</span></a>
                            <p>Creative strategy, digital marketing and web experiences for businesses and community organizations.</p>
                            <div class="footer-social">
                                <a href="https://www.facebook.com/share/1Djs1nTJrE/?mibextid=wwXIfr" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><i class="fab fa-facebook-f"></i></a>
                                <a href="https://www.instagram.com/winning_creative_digital/" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><i class="fab fa-instagram"></i></a>
                            </div>
                        </div>
                        <div class="footer-links"><h4>Explore</h4><ul><li><a href="about.html">About</a></li><li><a href="services.html">Services</a></li><li><a href="projects.html">Projects</a></li><li><a href="contact.html">Contact</a></li></ul></div>
                        <div class="footer-services"><h4>Featured work</h4><ul><li><a href="sky-beach.html">Sky Beach Resort</a></li><li><a href="selam.html">SELAM Initiative</a></li><li><a href="home2home.html">Home2Home App</a></li></ul></div>
                        <div class="footer-contact"><h4>Contact</h4><ul><li><i class="fas fa-location-dot"></i> <span data-shell-content="location">Kisumu and Kisii, Kenya</span></li><li><i class="fas fa-envelope"></i> <a data-shell-content="email" data-shell-href="emailLink" href="mailto:winningugckenya@gmail.com">winningugckenya@gmail.com</a></li><li><i class="fas fa-phone"></i> <a data-shell-content="phone" data-shell-href="phoneLink" href="tel:+254758413152">0758 413 152</a></li></ul></div>
                    </div>
                    <div class="footer-bottom"><p>&copy; ${new Date().getFullYear()} Winning Creative Digital. All rights reserved.</p></div>
                </div>
            </footer>`;
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async function (event) {
            event.preventDefault();
            const feedback = document.getElementById('contact-feedback');
            const submitButton = contactForm.querySelector('button[type="submit"]');
            feedback.textContent = 'Sending your enquiry…';
            feedback.classList.remove('is-error');
            submitButton.disabled = true;

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(Object.fromEntries(new FormData(contactForm).entries()))
                });
                let result;
                try {
                    result = await response.json();
                } catch (error) {
                    throw new Error('The server returned an unexpected response. Please email or call us.');
                }
                if (!response.ok) throw new Error(result.error || 'Unable to send your enquiry.');
                feedback.textContent = 'Thank you. Your enquiry has been sent to our team.';
                contactForm.reset();
            } catch (error) {
                console.error('Unable to submit website enquiry:', error);
                feedback.textContent = error.message || 'Unable to send your enquiry. Please email or call us.';
                feedback.classList.add('is-error');
            } finally {
                submitButton.disabled = false;
            }
        });
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            filterButtons.forEach(function (item) { item.classList.remove('active'); });
            button.classList.add('active');
            const filter = button.dataset.filter;
            document.querySelectorAll('.portfolio-item').forEach(function (item) {
                item.hidden = filter !== 'all' && item.dataset.category !== filter;
            });
        });
    });
}());
