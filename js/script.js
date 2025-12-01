document.addEventListener('DOMContentLoaded', function() {
    // Get all links with the class 'scroll-to-section'
    const scrollLinks = document.querySelectorAll('.scroll-to-section');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if it's an internal link (starts with #)
            if (href.startsWith('#')) {
                e.preventDefault();
                
                // Find the target element
                const targetElement = document.querySelector(href);
                
                if (targetElement) {
                    // Calculate the position with offset for fixed header
                    const offsetTop = targetElement.offsetTop - 80; // 80px is approximately the header height
                
                    // Scroll to the calculated position smoothly
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});