document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('cta-button');
    const wave = document.querySelector('.wave-overlay');

    // Button click interaction
    button.addEventListener('click', () => {
        alert('Ready to illuminate your marketing? Redirecting to audit...');
        // window.location.href = '/audit'; // Example redirect
    });

    // Parallax effect on mouse move
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        
        wave.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.1)`;
    });
});
// Add this to your existing script.js
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Target the About section content
document.addEventListener('DOMContentLoaded', () => {
    const aboutContent = document.querySelector('#about');
    if (aboutContent) {
        aboutContent.style.opacity = "0";
        aboutContent.style.transform = "translateY(30px)";
        aboutContent.style.transition = "all 1s ease-out";
        observer.observe(aboutContent);
    }
});
// --- LUMEN GET STARTED LOGIC ---
(function() {
    // We use a "Self-Executing Function" to keep these variables private
    // This prevents "getStartedBtn" from clashing with any other "btn" variables
    
    document.addEventListener('DOMContentLoaded', () => {
        const lumenBtn = document.getElementById('cta-button');
        const lumenModal = document.getElementById('get-started-modal');
        const lumenClose = document.getElementById('close-modal');

        // Only run if the elements actually exist on the current page
        if (lumenBtn && lumenModal) {
            
            // Open Modal
            lumenBtn.addEventListener('click', (e) => {
                e.preventDefault();
                lumenModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden'; // Stop background scroll
            });

            // Close Modal function
            const closeModalWindow = () => {
                lumenModal.classList.add('hidden');
                document.body.style.overflow = ''; // Restore scroll
            };

            if (lumenClose) {
                lumenClose.addEventListener('click', closeModalWindow);
            }

            // Close on backdrop click
            lumenModal.addEventListener('click', (e) => {
                if (e.target === lumenModal || e.target.classList.contains('backdrop-blur-md')) {
                    closeModalWindow();
                }
            });
        }
    });
})();