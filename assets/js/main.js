// Function to handle form submission
document.getElementById('enrollForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // In the future, you can integrate EmailJS here just like your brochure form
    alert('Thank you for your interest! Our team will contact you within 24 hours to confirm your seat.');
    this.reset();
});

// Function for smooth scrolling when clicking links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
