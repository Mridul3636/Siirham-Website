// Authentication Check
function checkAuth() {
    const currentPage = window.location.pathname.split('/').pop();
    const isLoggedIn = localStorage.getItem('siirhamLoggedIn');
    const skipCheck = localStorage.getItem('skipAuthCheck');
    
    if (skipCheck) {
        localStorage.removeItem('skipAuthCheck');
        return;
    }
    
    if (!isLoggedIn && currentPage !== 'login.html' && currentPage !== 'signup.html') {
        window.location.href = 'login.html';
    }
}

// Check auth on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', checkAuth);
} else {
    checkAuth();
}

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Sticky Navigation
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(201, 163, 255, 0.15)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(201, 163, 255, 0.1)';
        }
    }
});

// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartIcon.textContent = `Cart (${totalItems})`;
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    location.reload();
}

function addToCart(productId, productName, productPrice) {
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ 
            id: productId, 
            name: productName || 'Product', 
            price: productPrice || 0, 
            quantity: 1 
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Product added to cart!');
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #C9A3FF;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(201, 163, 255, 0.3);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Product Detail Page Functions
function changeImage(imageNumber) {
    const mainImage = document.getElementById('mainImage');
    if (mainImage) {
        const images = [
            'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=700&fit=crop',
            'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&h=700&fit=crop',
            'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=700&fit=crop',
            'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&h=700&fit=crop'
        ];
        mainImage.style.backgroundImage = `url('${images[imageNumber - 1]}')`;
    }
}

function selectColor(element) {
    document.querySelectorAll('.color-option').forEach(option => {
        option.classList.remove('active');
    });
    element.classList.add('active');
}

function selectSize(element) {
    document.querySelectorAll('.size-option').forEach(option => {
        option.classList.remove('active');
    });
    element.classList.add('active');
}

// Cart Page Functions
function updateQuantity(itemId, change) {
    const qtyElement = document.getElementById(`qty-${itemId}`);
    if (qtyElement) {
        let currentQty = parseInt(qtyElement.textContent);
        currentQty += change;
        if (currentQty < 1) currentQty = 1;
        qtyElement.textContent = currentQty;
        
        // Update totals (simplified calculation)
        updateCartTotals();
    }
}

function updateCartTotals() {
    const subtotalElement = document.getElementById('subtotal');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');
    
    if (subtotalElement && taxElement && totalElement) {
        // Simplified calculation
        const qty1 = parseInt(document.getElementById('qty-1')?.textContent || 0);
        const qty2 = parseInt(document.getElementById('qty-2')?.textContent || 0);
        
        const subtotal = (299 * qty1) + (199 * qty2);
        const tax = subtotal * 0.1;
        const total = subtotal + tax;
        
        subtotalElement.textContent = `$${subtotal}`;
        taxElement.textContent = `$${tax.toFixed(2)}`;
        totalElement.textContent = `$${total.toFixed(2)}`;
    }
}

// Form Submissions
function handleFormSubmission(formId, successMessage) {
    const form = document.getElementById(formId);
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            showNotification(successMessage);
            form.reset();
        });
    }
}

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotification('Thank you for subscribing!');
        newsletterForm.reset();
    });
}

// Checkout Function
function placeOrder() {
    showNotification('Order placed successfully! Thank you for your purchase.');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}

// Focus effects for form inputs
document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.borderColor = '#C9A3FF';
            input.style.boxShadow = '0 0 0 3px rgba(201, 163, 255, 0.1)';
        });
        
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.style.borderColor = '#eee';
                input.style.boxShadow = 'none';
            }
        });
    });

    // Initialize cart count
    updateCartCount();

    // Initialize form handlers
    handleFormSubmission('contactForm', 'Message sent successfully!');
    
    // Login Form Handler
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            const storedUser = JSON.parse(localStorage.getItem('siirhamUser'));
            
            if (storedUser && storedUser.email === email && storedUser.password === password) {
                localStorage.setItem('siirhamLoggedIn', 'true');
                showNotification('Login successful!');
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else {
                showNotification('Invalid credentials!');
            }
        });
    }
    
    // Signup Form Handler
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                showNotification('Passwords do not match!');
                return;
            }
            
            const userData = {
                firstName,
                lastName,
                email,
                password
            };
            
            localStorage.setItem('siirhamUser', JSON.stringify(userData));
            showNotification('Account created successfully!');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        });
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('siirhamLoggedIn');
            window.location.href = 'login.html';
        });
    }
});

// Smooth scrolling for anchor links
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

// Add loading animation for buttons
document.querySelectorAll('button, .cta-button').forEach(button => {
    button.addEventListener('click', function() {
        if (!this.classList.contains('loading')) {
            this.classList.add('loading');
            setTimeout(() => {
                this.classList.remove('loading');
            }, 1000);
        }
    });
});

// Add CSS for loading animation
const style = document.createElement('style');
style.textContent = `
    .loading {
        position: relative;
        pointer-events: none;
    }
    
    .loading::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20px;
        height: 20px;
        margin: -10px 0 0 -10px;
        border: 2px solid transparent;
        border-top: 2px solid currentColor;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
    
    textarea:focus {
        border-color: #C9A3FF !important;
        box-shadow: 0 0 0 3px rgba(201, 163, 255, 0.1) !important;
    }
`;
document.head.appendChild(style);