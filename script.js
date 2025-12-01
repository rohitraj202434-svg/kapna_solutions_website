         // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            // Set current year
            document.getElementById('year').textContent = new Date().getFullYear();
            
            // Set initial active page
            updateActiveNav('home');
            
            // Show desktop CTA on larger screens
            if (window.innerWidth >= 768) {
                document.getElementById('desktopCTA').style.display = 'inline-flex';
            }
            
            // Handle window resize
            window.addEventListener('resize', function() {
                if (window.innerWidth >= 768) {
                    document.getElementById('desktopCTA').style.display = 'inline-flex';
                    document.getElementById('mobileNav').classList.remove('active');
                    document.getElementById('menuIcon').style.display = 'block';
                    document.getElementById('closeIcon').style.display = 'none';
                } else {
                    document.getElementById('desktopCTA').style.display = 'none';
                }
            });
        });

        // Navigation functions
        function navigateTo(page) {
            // Hide all pages
            const pages = document.querySelectorAll('.page');
            pages.forEach(p => p.classList.remove('active'));
            
            // Show selected page
            const targetPage = document.getElementById(page + 'Page');
            if (targetPage) {
                targetPage.classList.add('active');
            }
            
            // Update active nav link
            updateActiveNav(page);
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function updateActiveNav(page) {
            const navLinks = document.querySelectorAll('.nav-link');
            navLinks.forEach(link => {
                if (link.getAttribute('data-page') === page || link.textContent.toLowerCase() === page) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
        }

        function toggleMobileMenu() {
            const mobileNav = document.getElementById('mobileNav');
            const menuIcon = document.getElementById('menuIcon');
            const closeIcon = document.getElementById('closeIcon');
            
            mobileNav.classList.toggle('active');
            
            if (mobileNav.classList.contains('active')) {
                menuIcon.style.display = 'none';
                closeIcon.style.display = 'block';
            } else {
                menuIcon.style.display = 'block';
                closeIcon.style.display = 'none';
            }
        }

        // Form handlers
        // function handleNewsletterSubmit(event) {
        //     event.preventDefault();
        //     const form = event.target;
        //     const email = form.querySelector('input[type="email"]').value;
            
        //     alert('Thank you for subscribing! We\'ll keep you updated with Kapna Solutions Insights.\n\nEmail: ' + email);
        //     form.reset();
        // }

        function handleContactSubmit(event) {
            event.preventDefault();
            const form = event.target;
            const name = form.querySelector('input[type="text"]').value;
            const email = form.querySelector('input[type="email"]').value;
            
            alert('Thank you for contacting us, ' + name + '!\n\nWe\'ll get back to you at ' + email + ' within 24 hours.');
            form.reset();
        }
       
  // Show button when user scrolls down 200px
  window.onscroll = function() {
    let btn = document.getElementById("backToTopBtn");
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
      btn.style.display = "block";
    } else {
      btn.style.display = "none";
    }
  };

  // Scroll to top smoothly
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }


    