document.addEventListener('DOMContentLoaded', function() {
    // Theme Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const html = document.documentElement;
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            if (html.classList.contains('dark-mode')) {
                html.classList.remove('dark-mode');
                if (themeIcon) {
                    themeIcon.textContent = 'dark_mode';
                }
                localStorage.setItem('theme', 'light');
            } else {
                html.classList.add('dark-mode');
                if (themeIcon) {
                    themeIcon.textContent = 'light_mode';
                }
                localStorage.setItem('theme', 'dark');
            }
        });
    }
    
    // Initialize theme from localStorage
    if (localStorage.getItem('theme') === 'dark') {
        html.classList.add('dark-mode');
        if (themeIcon) {
            themeIcon.textContent = 'light_mode';
        }
    }
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
        });
    }
});
