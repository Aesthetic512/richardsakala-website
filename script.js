// Dynamic greeting based on time of day
function updateGreeting() {
    const hour = new Date().getHours();
    let greeting;
    
    if (hour < 12) greeting = "Good Morning!";
    else if (hour < 18) greeting = "Good Afternoon!";
    else greeting = "Good Evening!";
    
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle && !heroTitle.innerHTML.includes(greeting)) {
        heroTitle.innerHTML = greeting + " Welcome to My Personal Website";
    }
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    updateGreeting();
    
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message. Richard Sakala from Kapasa Makasa University will get back to you soon.');
            form.reset();
        });
    }
    
    // Add fade-in animation for elements
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.5s ease-out';
        observer.observe(section);
    });
});