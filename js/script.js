// Mobile Menu Toggle
const hamburgerMenu = document.querySelector('.hamburger-menu');
const navMenu = document.querySelector('.nav-menu');

hamburgerMenu.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'block' ? 'none' : 'block';
    hamburgerMenu.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.style.display = 'none';
        hamburgerMenu.classList.remove('active');
    });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active');
    });
});

// Review Slider
let currentReviewIndex = 0;
const reviewCards = document.querySelectorAll('.review-card');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    const slider = document.querySelector('.review-slider');
    const offset = -index * 100;
    slider.style.transform = `translateX(${offset}%)`;
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    currentReviewIndex = index;
}

// Auto slide every 5 seconds
setInterval(() => {
    const nextIndex = (currentReviewIndex + 1) % reviewCards.length;
    showSlide(nextIndex);
}, 5000);

// Dot click handler
function currentSlide(index) {
    showSlide(index);
}

// Add to Cart
let cartCount = 0;
const cartCountElement = document.querySelector('.cart-count');
const addCartButtons = document.querySelectorAll('.btn-add-cart');

addCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        cartCount++;
        cartCountElement.textContent = cartCount;
        
        // Show feedback
        const originalText = button.textContent;
        button.textContent = '✓ 추가됨';
        button.style.background = 'var(--secondary-color)';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = 'var(--primary-color)';
        }, 1500);
    });
});

// Contact Form Submission
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Validate
        if (!name || !email || !subject || !message) {
            alert('모든 필드를 작성해주세요.');
            return;
        }
        
        // Show success message
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = '✓ 전송 완료!';
        submitButton.style.background = 'var(--secondary-color)';
        
        // Reset form
        contactForm.reset();
        
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.style.background = '';
        }, 2000);
    });
}

// Search Button
const searchBtn = document.querySelector('.search-btn');
if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        alert('검색 기능은 추후 구현될 예정입니다.');
    });
}

// Login Button
const loginBtn = document.querySelector('.login-btn');
if (loginBtn) {
    loginBtn.addEventListener('click', () => {
        alert('로그인 페이지로 이동합니다.');
    });
}

// Cart Button
const cartBtn = document.querySelector('.cart-btn');
if (cartBtn) {
    cartBtn.addEventListener('click', () => {
        if (cartCount === 0) {
            alert('장바구니가 비어있습니다.');
        } else {
            alert(`장바구니에 ${cartCount}개의 상품이 있습니다.`);
        }
    });
}

// Shop Now Button
const shopNowBtn = document.querySelector('.hero-buttons .btn-primary');
if (shopNowBtn) {
    shopNowBtn.addEventListener('click', () => {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
}

// Explore Collection Button
const exploreBtn = document.querySelector('.hero-buttons .btn-secondary');
if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
        document.getElementById('best').scrollIntoView({ behavior: 'smooth' });
    });
}

// Create Your Case Button
const createCaseBtn = document.querySelector('.custom-text .btn-primary');
if (createCaseBtn) {
    createCaseBtn.addEventListener('click', () => {
        alert('커스텀 디자인 페이지로 이동합니다.');
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for fade-in animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply observer to various elements
document.querySelectorAll('.value-card, .product-card, .category-card, .review-card, .faq-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Parallax effect on hero section
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollY = window.scrollY;
        hero.style.backgroundPosition = `center ${scrollY * 0.5}px`;
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on mobile
    const isMobile = window.innerWidth <= 768;
    
    if (isMobile) {
        // Adjust mobile-specific behaviors
        console.log('Mobile view detected');
    }
    
    // Show initial slide
    showSlide(0);
});

// Handle window resize
window.addEventListener('resize', () => {
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
        navMenu.style.display = 'none';
    } else {
        navMenu.style.display = 'flex';
    }
});

// Product card click events
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', function(e) {
        if (!e.target.closest('.btn-add-cart')) {
            alert('상품 상세 페이지로 이동합니다.');
        }
    });
});

// Category card click events
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        alert('카테고리 상품 목록으로 이동합니다.');
    });
});

// Log page load
console.log('CaseStudio 웹사이트가 성공적으로 로드되었습니다!');
