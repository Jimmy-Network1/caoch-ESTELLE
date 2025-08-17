const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdBf_EaOu6sdC0fDBSiE4DHntk_KbsCVnGCPsExljl2hsf42A/viewform?usp=dialog";

document.addEventListener('DOMContentLoaded', function() {
    // Form validation and submission
    const registrationForm = document.getElementById('registrationForm');
    const paymentBtn = document.getElementById('simulatePayment');
    const confirmationMessage = document.getElementById('confirmationMessage');
    const loader = document.getElementById('loader');
    const faqItems = document.querySelectorAll('.faq-item');
    const backToTopBtn = document.getElementById('backToTop');
    
    // Simulate Orange Money payment
    if (paymentBtn) {
        paymentBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            loader.classList.remove('hidden');
            
            setTimeout(() => {
                loader.classList.add('hidden');
                alert('Paiement simulé avec succès! En production, cette fonctionnalité serait connectée à Orange Money.');
            }, 2000);
        });
    }
    
    // Form submission
    if (registrationForm) {
        registrationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            const fullname = document.getElementById('fullname').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const city = document.getElementById('city').value.trim();
            
            // Email regex validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!fullname || !email || !phone || !city) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            if (!emailRegex.test(email)) {
                alert('Veuillez entrer une adresse email valide.');
                return;
            }
            
            // Show loader
            loader.classList.remove('hidden');
            
            // Simulate form submission (replace with actual Google Forms/SheetMonkey integration)
            setTimeout(() => {
                loader.classList.add('hidden');
                
                // Show confirmation message
                confirmationMessage.classList.remove('hidden');
                
                // Scroll to confirmation
                confirmationMessage.scrollIntoView({ behavior: 'smooth' });
                
                // Reset form
                registrationForm.reset();
                
                // Generate ticket code
                const ticketCode = 'MC-' + Math.floor(1000 + Math.random() * 9000);
                console.log('Ticket generated:', ticketCode);
                
                // Here you would normally:
                // 1. Send data to Google Forms/SheetMonkey
                // 2. Process payment verification
                // 3. Send confirmation email with ticket
                
            }, 1500);
        });
    }
    
    // FAQ Accordion functionality
    faqItems.forEach(item => {
        const question = item.querySelector('h3');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('i');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').classList.add('hidden');
            });
            
            // Toggle current item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                answer.classList.remove('hidden');
            }
        });
    });
    
    // Back to Top Button
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.remove('hidden');
        } else {
            backToTopBtn.classList.add('hidden');
        }
    });
    
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
