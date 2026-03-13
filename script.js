// Wait for the HTML document to fully load before running the script
document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // Mobile Menu Functionality
    // ==========================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        // Toggle menu when the hamburger icon is clicked
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Automatically close the mobile menu when a link is clicked
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // ==========================================
    // Contact Form Simulation
    // ==========================================
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            // Prevent the page from refreshing when the form is submitted
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            // 1. Show loading state on the button
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;

            // 2. Simulate a network request delay (1.5 seconds)
            setTimeout(() => {
                // Show the green success message
                formStatus.classList.remove('hidden');

                // Reset the button back to normal
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;

                // Clear the form inputs
                contactForm.reset();

                // 3. Hide the success message after 4 seconds
                setTimeout(() => {
                    formStatus.classList.add('hidden');
                }, 4000);

            }, 1500);
        });
    }
});