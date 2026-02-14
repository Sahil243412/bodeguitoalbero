document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form submission handling
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = bookingForm.querySelector('button');
            const originalText = submitBtn.innerText;

            submitBtn.disabled = true;
            submitBtn.innerText = 'Sending...';

            setTimeout(() => {
                alert('Thank you! Your table reservation request has been sent. We will contact you shortly to confirm.');
                bookingForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerText = originalText;
            }, 1500);
        });
    }

    // Inject Gallery Items
    const galleryContainer = document.getElementById('gallery-container');
    const galleryItems = [
        { src: 'https://images.unsplash.com/photo-1515443961218-1523674a2761?q=80&w=800&auto=format&fit=crop', alt: 'Classic Tapas' },
        { src: 'https://images.unsplash.com/photo-1534073828943-f801091bb18c?q=80&w=800&auto=format&fit=crop', alt: 'Spanish Wine' },
        { src: 'https://images.unsplash.com/photo-1600335895229-6e75511892c8?q=80&w=800&auto=format&fit=crop', alt: 'Tapas Bar Interior' },
        { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=800&auto=format&fit=crop', alt: 'Traditional Dish' }
    ];

    if (galleryContainer) {
        galleryItems.forEach(item => {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.innerHTML = `<img src="${item.src}" alt="${item.alt}" loading="lazy">`;
            galleryContainer.appendChild(div);
        });
    }

    // Update Hero background with a backup placeholder if generation fails
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.backgroundImage = "url('https://images.unsplash.com/photo-1544124499-5223841a156e?q=80&w=1600&auto=format&fit=crop')";
        hero.style.backgroundSize = "cover";
        hero.style.backgroundPosition = "center";
    }

    // Add About Section Image
    const aboutImgContainer = document.getElementById('about-img-container');
    if (aboutImgContainer) {
        aboutImgContainer.innerHTML = `<img src="https://images.unsplash.com/photo-1514361892635-6b07e31e75f9?q=80&w=800&auto=format&fit=crop" alt="Bodeguita Albero Interior" style="width:100%; height:100%; object-fit:cover;">`;
    }

    // Add Map Placeholder
    const mapContainer = document.getElementById('map-img-container');
    if (mapContainer) {
        mapContainer.innerHTML = `<div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center; background:#eee; color:#666; font-weight:bold; flex-direction:column;">
            <span>📍 Calle Pagés del Corro Nº 52, Sevilla</span>
            <small style="margin-top:10px;">[Interactive Map Integration Pending]</small>
        </div>`;
    }

    // Scroll reveal animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.section, .card, .menu-category').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(el);
    });

    // Simple reveal CSS via JS
    const style = document.createElement('style');
    style.innerHTML = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});
