// =============================================
// VYNAURA - CLEAN MAIN SCRIPT
// =============================================

// Force scroll to top on page load
window.onbeforeunload = function() {
    window.scrollTo(0, 0);
}
console.log('VynAura - Initializing...');

// =============================================
// LOADING SCREEN MANAGEMENT
// =============================================

function handleLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    const modelLoading = document.getElementById('modelLoading');
    
    console.log('Handling loading screens...');
    
    // Hide 3D model loading if exists
    if (modelLoading) {
        modelLoading.style.display = 'none';
    }
    
    // Hide main loading screen with transition
    if (loadingScreen) {
        loadingScreen.classList.add('hidden');
        
        // Remove from DOM after transition
        setTimeout(() => {
            loadingScreen.remove();
            console.log('Loading screen removed');
        }, 800);
    }
}

// =============================================
// MAIN INITIALIZATION
// =============================================

function initializeSite() {
    console.log('Initializing VynAura site...');
    
    // Mark body as loaded
    document.body.classList.add('loaded');
    
    // Initialize all components
    initializeTheme();
    initializeMobileMenu();
    initializeSmoothScrolling();
    initializeShowMoreFeatures();
    initializeFormValidation();
    initializeCustomization();
    initializeEnhancedModel();
    setupAddToCart();
    improveMobileScrolling();
    
    console.log('VynAura site initialized successfully!');
}

// =============================================
// THEME MANAGEMENT
// =============================================

function initializeTheme() {
    const toggleBtn = document.querySelector('.switch');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('change', () => {
        const currentTheme = document.body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Load saved theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
    toggleBtn.checked = savedTheme === 'dark';
}
// =============================================
// MOBILE MENU - FIXED VERSION
// =============================================

function initializeMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navOverlay = document.querySelector('.nav-overlay');
    const regularNav = document.getElementById('regularNav');
    const dashboardNav = document.getElementById('dashboardNav');

    if (!menuToggle || !navOverlay) return;

    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.classList.toggle('active');
        navOverlay.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', isExpanded);
        
        // Show the appropriate navigation based on auth status
        const user = JSON.parse(localStorage.getItem('vynaura_user') || 'null');
        if (user && user.isLoggedIn) {
            // User is logged in - show dashboard nav
            dashboardNav.classList.toggle('active');
            regularNav.classList.remove('active');
        } else {
            // User is logged out - show regular nav
            regularNav.classList.toggle('active');
            dashboardNav.classList.remove('active');
        }
    });

    // Close menu when clicking overlay
    navOverlay.addEventListener('click', () => {
        closeMobileMenu();
    });

    // Close menu when clicking links (both navigations)
    const allNavLinks = document.querySelectorAll('.nav-links a');
    allNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });
}

function closeMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navOverlay = document.querySelector('.nav-overlay');
    const regularNav = document.getElementById('regularNav');
    const dashboardNav = document.getElementById('dashboardNav');
    
    if (regularNav) regularNav.classList.remove('active');
    if (dashboardNav) dashboardNav.classList.remove('active');
    if (menuToggle) menuToggle.classList.remove('active');
    if (navOverlay) navOverlay.classList.remove('active');
    
    if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
    }
}
// =============================================
// SMOOTH SCROLLING
// =============================================

function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =============================================
// SHOW MORE FEATURES - FIXED VERSION
// =============================================

function initializeShowMoreFeatures() {
    const showMoreBtn = document.getElementById('showMoreBtn');
    const hiddenFeatures = document.querySelectorAll('.hidden-feature');
    const featuresGrid = document.querySelector('.features-main-grid');
    
    if (!showMoreBtn || hiddenFeatures.length === 0) {
        console.log('Show More button or hidden features not found');
        return;
    }
    
    let isExpanded = false;
    
    console.log('Found', hiddenFeatures.length, 'hidden features');
    
    // Initialize hidden features as hidden
    hiddenFeatures.forEach(feature => {
        feature.style.display = 'none';
        feature.style.opacity = '0';
        feature.style.transform = 'translateY(20px)';
        feature.style.transition = 'all 0.3s ease';
    });
    
    showMoreBtn.addEventListener('click', function() {
        console.log('Show More button clicked, current state:', isExpanded);
        isExpanded = !isExpanded;
        
        // Toggle hidden features
        hiddenFeatures.forEach(feature => {
            if (isExpanded) {
                feature.style.display = 'block';
                setTimeout(() => {
                    feature.style.opacity = '1';
                    feature.style.transform = 'translateY(0)';
                }, 10);
            } else {
                feature.style.opacity = '0';
                feature.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    feature.style.display = 'none';
                }, 300);
            }
        });
        
        // Update button text and icon
        const btnText = showMoreBtn.querySelector('.btn-text');
        const btnIcon = showMoreBtn.querySelector('.btn-icon');
        
        if (isExpanded) {
            btnText.textContent = 'Show Less Features';
            btnIcon.classList.remove('fa-chevron-down');
            btnIcon.classList.add('fa-chevron-up');
            if (featuresGrid) {
                featuresGrid.classList.add('show-more-active');
            }
        } else {
            btnText.textContent = 'Show More Features';
            btnIcon.classList.remove('fa-chevron-up');
            btnIcon.classList.add('fa-chevron-down');
            if (featuresGrid) {
                featuresGrid.classList.remove('show-more-active');
            }
        }
        
        // Smooth scroll to maintain position
        this.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}

// =============================================
// PARTICLE EFFECTS
// =============================================

function createFallingParticles() {
    const container = document.querySelector('.hero');
    if (!container) return;
    
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'falling-particles';
    container.appendChild(particlesContainer);

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 3 + 1;
        const left = Math.random() * 100;
        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${Math.random() > 0.5 ? 'rgba(74, 108, 247, 0.9)' : 'rgba(211, 193, 243, 0.9)'};
            border-radius: 50%;
            left: ${left}%;
            top: -20px;
            animation: fall ${duration}s linear ${delay}s infinite;
        `;
        
        particlesContainer.appendChild(particle);
    }
}

// Add CSS for particles
const style = document.createElement('style');
style.textContent = `
    .falling-particles {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
        border-radius: 20px;
    }
    
    @keyframes fall {
        0% { transform: translateY(0) rotate(0deg); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(400px) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(style);

// =============================================
// CTA INTERACTIVE FEATURES
// =============================================

function initializeEnhancedCTA() {
    const unlockCards = document.querySelectorAll('.unlock-card');
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
    if (unlockCards.length === 0) return;
    
    let unlockedCount = 0;
    const totalCards = unlockCards.length;
    
    unlockCards.forEach(card => {
        card.addEventListener('click', function() {
            if (this.classList.contains('locked')) {
                showSignInPrompt(this);
            } else {
                showFeatureDetails(this);
            }
        });
        
        // Add hover effects
        card.addEventListener('mouseenter', function() {
            if (this.classList.contains('locked')) {
                this.style.transform = 'translateY(-5px) scale(1.02)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (this.classList.contains('locked')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
    
    // Simulate unlocking when user signs in
    window.unlockAllFeatures = function() {
        unlockCards.forEach(card => {
            card.classList.remove('locked');
            card.classList.add('unlocked');
            
            const badge = card.querySelector('.card-badge');
            if (badge) {
                badge.classList.remove('locked-badge');
                badge.classList.add('unlocked-badge');
                badge.innerHTML = '<i class="fas fa-check"></i> Unlocked';
            }
        });
        
        if (progressFill) progressFill.style.width = '100%';
        if (progressText) progressText.textContent = '100% Unlocked - Full Access!';
    };
    
    function showSignInPrompt(card) {
        const feature = card.getAttribute('data-feature');
        const featureNames = {
            'design': 'Design Studio',
            'ai': 'AI Features',
            'safety': 'Safety Suite',
            'pricing': 'Live Pricing'
        };
        
        if(confirm(`Sign in to unlock the ${featureNames[feature]} and start customizing your VynAura glasses!`)) {
            window.location.href = 'login.html';
        }
    }
    
    function showFeatureDetails(card) {
        const feature = card.getAttribute('data-feature');
        console.log(`Showing details for: ${feature}`);
    }
}

// =============================================
// FORM VALIDATION & STAR RATING
// =============================================

function initializeStarRating() {
    const stars = document.querySelectorAll('.stars i');
    if (stars.length === 0) return null;
    
    let currentRating = 0;

    stars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.getAttribute('data-rating'));
            currentRating = rating;
            updateStars(rating);
        });

        star.addEventListener('mouseenter', () => {
            const rating = parseInt(star.getAttribute('data-rating'));
            updateStars(rating, true);
        });

        star.addEventListener('mouseleave', () => {
            updateStars(currentRating);
        });
    });

    function updateStars(rating, isHover = false) {
        stars.forEach((s, index) => {
            if (index < rating) {
                s.classList.remove('far');
                s.classList.add('fas');
                s.style.transform = isHover ? 'scale(1.1)' : 'scale(1)';
            } else {
                s.classList.remove('fas');
                s.classList.add('far');
                s.style.transform = 'scale(1)';
            }
        });
    }

    return {
        getCurrentRating: () => currentRating,
        reset: () => {
            currentRating = 0;
            updateStars(0);
        }
    };
}

function initializeFormValidation() {
    const reviewForm = document.getElementById('reviewForm');
    if (!reviewForm) return;

    const starRating = initializeStarRating();
    if (!starRating) return;

    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (starRating.getCurrentRating() === 0) {
            showNotification('Please select a rating before submitting', 'warning');
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<div class="loading-spinner small"></div> Submitting...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            showNotification('Thank you for your review!', 'success');
            this.reset();
            starRating.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// =============================================
// NOTIFICATION SYSTEM
// =============================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Close button event
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-triangle',
        warning: 'exclamation-circle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// =============================================
// CUSTOMIZABLE GLASSES
// =============================================

function initializeCustomization() {
    const glassesBases = document.querySelectorAll('.glasses-base');
    const colorOptions = document.querySelectorAll('.color-option');
    const categories = document.querySelectorAll('.category');
    const categoryContents = document.querySelectorAll('.feature-category-content');
    const featureToggles = document.querySelectorAll('.feature-toggle input');
    
    if (glassesBases.length === 0) return;
    
    let currentColor = 'black';
    let selectedFeatures = new Set(['basic-ar', 'voice-control']);
    let basePrice = 499;
    
    // Initialize - show only black glasses by default
    glassesBases.forEach(glasses => {
        if (glasses.getAttribute('data-color') === 'black') {
            glasses.classList.add('active');
        } else {
            glasses.classList.remove('active');
        }
    });
    
    // Color Selection
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            colorOptions.forEach(opt => opt.classList.remove('active'));
            this.classList.add('active');
            
            const selectedColor = this.getAttribute('data-color');
            currentColor = selectedColor;
            
            // Hide all glasses first
            glassesBases.forEach(glasses => {
                glasses.classList.remove('active');
                glasses.style.display = 'none';
                glasses.style.opacity = '0';
            });
            
            // Show selected glasses
            const selectedGlasses = document.querySelector(`.glasses-base[data-color="${selectedColor}"]`);
            if (selectedGlasses) {
                selectedGlasses.style.display = 'block';
                setTimeout(() => {
                    selectedGlasses.classList.add('active');
                    selectedGlasses.style.opacity = '1';
                    selectedGlasses.style.transform = 'scale(1.1)';
                    
                    setTimeout(() => {
                        selectedGlasses.style.transform = 'scale(1)';
                    }, 300);
                }, 10);
            }
        });
    });
    
    // Category Navigation
    categories.forEach(category => {
        category.addEventListener('click', function() {
            const categoryId = this.getAttribute('data-category');
            
            categories.forEach(cat => cat.classList.remove('active'));
            this.classList.add('active');
            
            categoryContents.forEach(content => {
                content.classList.remove('active');
                if (content.id === categoryId) {
                    content.classList.add('active');
                }
            });
        });
    });
    
    // Feature Toggles
    featureToggles.forEach(toggle => {
        toggle.addEventListener('change', function() {
            const featureItem = this.closest('.feature-item');
            const feature = featureItem.getAttribute('data-feature');
            
            if (this.checked) {
                selectedFeatures.add(feature);
            } else {
                selectedFeatures.delete(feature);
            }
            
            updatePricing();
        });
    });
    
    function updatePricing() {
        let featuresTotal = 0;
        
        featureToggles.forEach(toggle => {
            if (toggle.checked) {
                const featureItem = toggle.closest('.feature-item');
                const price = parseInt(featureItem.getAttribute('data-price'));
                featuresTotal += price;
            }
        });
        
        const finalPrice = basePrice + featuresTotal;
        
        const featuresTotalEl = document.getElementById('featuresTotal');
        const finalPriceEl = document.getElementById('finalPrice');
        const cartPriceEl = document.getElementById('cartPrice');
        
        if (featuresTotalEl) featuresTotalEl.textContent = `$${featuresTotal}`;
        if (finalPriceEl) finalPriceEl.textContent = `$${finalPrice}`;
        if (cartPriceEl) cartPriceEl.textContent = finalPrice;
        
        if (finalPriceEl) {
            finalPriceEl.style.transform = 'scale(1.1)';
            setTimeout(() => {
                finalPriceEl.style.transform = 'scale(1)';
            }, 300);
        }
    }
    
    // Initialize pricing
    updatePricing();
}

// =============================================
// 3D MODEL ENHANCEMENTS
// =============================================

function initializeEnhancedModel() {
    const modelViewer = document.querySelector('model-viewer');
    if (!modelViewer) return;
    
    modelViewer.addEventListener('load', () => {
        console.log('3D model loaded, applying enhanced settings...');
        
        setTimeout(() => {
            modelViewer.cameraOrbit = '0deg 75deg 2.3m';
            modelViewer.fieldOfView = '25deg';
            modelViewer.cameraTarget = '0m 0.1m 0m';
        }, 1000);
    });
    
    setupZoomControls(modelViewer);
    addResetButton();
}

function setupZoomControls(modelViewer) {
    let scale = 1;
    const minScale = 0.8;
    const maxScale = 1.5;
    
    modelViewer.addEventListener('wheel', (event) => {
        event.preventDefault();
        
        const delta = -event.deltaY * 0.01;
        scale = Math.min(maxScale, Math.max(minScale, scale + delta));
        
        const newDistance = 2.5 / scale;
        modelViewer.cameraOrbit = `0deg 75deg ${newDistance}m`;
    });
    
    let touchStartDistance = 0;
    
    modelViewer.addEventListener('touchstart', (event) => {
        if (event.touches.length === 2) {
            touchStartDistance = getTouchDistance(event.touches);
        }
    });
    
    modelViewer.addEventListener('touchmove', (event) => {
        if (event.touches.length === 2) {
            event.preventDefault();
            const currentDistance = getTouchDistance(event.touches);
            const delta = (currentDistance - touchStartDistance) * 0.01;
            
            scale = Math.min(maxScale, Math.max(minScale, scale + delta));
            const newDistance = 2.5 / scale;
            modelViewer.cameraOrbit = `0deg 75deg ${newDistance}m`;
            
            touchStartDistance = currentDistance;
        }
    });
}

function getTouchDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
}

function resetCamera() {
    const modelViewer = document.querySelector('model-viewer');
    if (modelViewer) {
        modelViewer.cameraOrbit = '0deg 75deg 2.5m';
        modelViewer.fieldOfView = '30deg';
    }
}

function addResetButton() {
    const hints = document.querySelector('.interaction-hints');
    if (hints) {
        const resetHint = document.createElement('div');
        resetHint.className = 'hint reset-hint';
        resetHint.innerHTML = `
            <i class="fas fa-sync-alt"></i>
            <span>Reset view</span>
        `;
        resetHint.addEventListener('click', resetCamera);
        hints.appendChild(resetHint);
    }
}

// =============================================
// CART FUNCTIONALITY
// =============================================

function setupAddToCart() {
    const addToCartBtn = document.querySelector('.add-to-cart');
    const cartMessage = document.getElementById('cartMessage');
    const closeMessageBtn = document.getElementById('closeMessage');
    
    if (!addToCartBtn || !cartMessage) return;
    
    addToCartBtn.addEventListener('click', function(e) {
        e.preventDefault();
        showCartMessage(cartMessage);
    });
    
    if (closeMessageBtn) {
        closeMessageBtn.addEventListener('click', function() {
            hideCartMessage(cartMessage);
        });
    }
    
    if (cartMessage) {
        cartMessage.addEventListener('click', function(e) {
            if (e.target === this) {
                hideCartMessage(this);
            }
        });
    }
}

function showCartMessage(messageElement) {
    messageElement.classList.add('show');
    
    setTimeout(() => {
        hideCartMessage(messageElement);
    }, 5000);
}

function hideCartMessage(messageElement) {
    messageElement.classList.remove('show');
}

// =============================================
// MOBILE SCROLLING IMPROVEMENTS
// =============================================

function improveMobileScrolling() {
    const featuresList = document.querySelector('.features-list');
    
    if (featuresList && 'ontouchstart' in window) {
        featuresList.classList.add('touch-scroll');
    }
}

// =============================================
// SCROLL ANIMATIONS & NAVBAR EFFECTS
// =============================================

function initializeScrollAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

function initializeNavbarScroll() {
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        }
    }

    window.addEventListener('scroll', throttle(() => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, 100));
}
// =============================================
// USER AUTHENTICATION & DASHBOARD
// =============================================
function checkUserAuth() {
    const user = JSON.parse(localStorage.getItem('vynaura_user') || 'null');
    const customizeSection = document.getElementById('customize');
    const signinCta = document.getElementById('signin-cta');
    const signInBtn = document.getElementById('signInBtn');
    const userStatus = document.getElementById('userStatus');
    const userDashboard = document.getElementById('userDashboard');
    const mainHero = document.querySelector('.hero');
    const featuresSection = document.querySelector('.features-show-more');
    
    if (user && user.isLoggedIn) {
        // User is logged in - SHOW DASHBOARD
        console.log('User logged in, showing dashboard');
        
        // Show user elements
        if (userDashboard) userDashboard.style.display = 'block';
        if (customizeSection) customizeSection.style.display = 'block';
        if (userStatus) userStatus.style.display = 'flex';
        
        // Hide regular sections
        if (mainHero) mainHero.style.display = 'none';
        if (featuresSection) featuresSection.style.display = 'none';
        if (signinCta) signinCta.style.display = 'none';
        if (signInBtn) signInBtn.style.display = 'none';
        
        // Update user info
        showUserStatus(user);
        updateUserDashboard(user);
        
    } else {
        // User is logged out - SHOW REGULAR SITE
        console.log('User logged out, showing regular site');
        
        // Show regular sections
        if (mainHero) mainHero.style.display = 'block';
        if (featuresSection) featuresSection.style.display = 'block';
        if (signinCta) signinCta.style.display = 'block';
        if (signInBtn) signInBtn.style.display = 'flex';
        
        // Hide user elements
        if (userDashboard) userDashboard.style.display = 'none';
        if (customizeSection) customizeSection.style.display = 'none';
        if (userStatus) userStatus.style.display = 'none';
    }
}

function updateUserDashboard(user) {
    // Update user greeting
    const userGreeting = document.getElementById('userGreeting');
    if (userGreeting) {
        userGreeting.textContent = user.name || user.email.split('@')[0];
    }
    
    // Update design progress based on user activity
    const designProgress = document.getElementById('designProgress');
    if (designProgress) {
        // Simulate progress based on user data
        const progress = user.designProgress || '60%';
        designProgress.textContent = progress;
        
        // Update progress bar
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
            progressFill.style.width = progress;
        }
    }
}

function scrollToCustomization() {
    const customizeSection = document.getElementById('customize');
    if (customizeSection) {
        customizeSection.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
        });
    }
}

function showOrderStatus() {
    alert('Order status feature coming soon!');
    // You can implement a modal or redirect here
}

function showSavedDesigns() {
    alert('Saved designs feature coming soon!');
    // You can implement a modal or redirect here
}

function showRecommendations() {
    alert('AI recommendations feature coming soon!');
    // You can implement a modal or redirect here
}

// Update the logout function
function logout() {
    // Remove user data
    localStorage.removeItem('vynaura_user');
    sessionStorage.removeItem('vynaura_user');
    
    // Reload to show regular site
    window.location.href = 'index.html';
}



// =============================================
// USER AUTHENTICATION
// =============================================

function getUserData() {
    const userData = sessionStorage.getItem('vynaura_user') || localStorage.getItem('vynaura_user');
    return userData ? JSON.parse(userData) : null;
}
function checkUserAuth() {
    const user = JSON.parse(localStorage.getItem('vynaura_user') || 'null');
    const customizeSection = document.getElementById('customize');
    const signinCta = document.getElementById('signin-cta');
    const signInBtn = document.getElementById('signInBtn');
    const userStatus = document.getElementById('userStatus');
    const userDashboard = document.getElementById('userDashboard');
    const mainHero = document.querySelector('.hero');
    const featuresSection = document.querySelector('.features-show-more');
    const reviewsSection = document.querySelector('.reviews');
    const downloadSection = document.querySelector('.download');
    
    if (user && user.isLoggedIn) {
        // User is logged in - SHOW DASHBOARD VIEW
        console.log('User logged in, showing dashboard view');
        
        // Show user elements
        if (userDashboard) userDashboard.style.display = 'block';
        if (customizeSection) customizeSection.style.display = 'block';
        if (userStatus) userStatus.style.display = 'flex';
        
        // Hide regular site sections
        if (mainHero) mainHero.style.display = 'none';
        if (featuresSection) featuresSection.style.display = 'none';
        if (signinCta) signinCta.style.display = 'none';
        if (signInBtn) signInBtn.style.display = 'none';
        if (reviewsSection) reviewsSection.style.display = 'none';
        if (downloadSection) downloadSection.style.display = 'none';
        
        // Update user info
        showUserStatus(user);
        updateUserDashboard(user);
        
    } else {
        // User is logged out - SHOW REGULAR SITE VIEW
        console.log('User logged out, showing regular site');
        
        // Show regular sections
        if (mainHero) mainHero.style.display = 'block';
        if (featuresSection) featuresSection.style.display = 'block';
        if (signinCta) signinCta.style.display = 'block';
        if (signInBtn) signInBtn.style.display = 'flex';
        if (reviewsSection) reviewsSection.style.display = 'block';
        if (downloadSection) downloadSection.style.display = 'block';
        
        // Hide user elements
        if (userDashboard) userDashboard.style.display = 'none';
        if (customizeSection) customizeSection.style.display = 'none';
        if (userStatus) userStatus.style.display = 'none';
    }
}
function showUserStatus(user) {
    const userStatus = document.getElementById('userStatus');
    const userName = document.getElementById('userName');
    
    // Update user name in dropdown
    if (userStatus && userName) {
        userName.textContent = user.fullName || user.name;
    }
}

function logout() {
    const customizeSection = document.getElementById('customize');
    const signinCta = document.getElementById('signin-cta');
    const signInBtn = document.getElementById('signInBtn');
    const userStatus = document.getElementById('userStatus');
    
    // Show sign in, hide user dropdown and customization
    if (customizeSection) customizeSection.style.display = 'none';
    if (signinCta) signinCta.style.display = 'block';
    if (signInBtn) signInBtn.style.display = 'flex';
    if (userStatus) userStatus.style.display = 'none';
    
    // Remove user data and redirect
    localStorage.removeItem('vynaura_user');
    sessionStorage.removeItem('vynaura_user');
    window.location.href = 'index.html';
}

// =============================================
// MAIN EVENT LISTENERS
// =============================================

// Single DOMContentLoaded listener
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - checking authentication');
    checkUserAuth();
    initializeScrollAnimations();
    initializeNavbarScroll();
    createFallingParticles();
    initializeEnhancedCTA();
});

// Single window load listener
window.addEventListener('load', function() {
    console.log('Window fully loaded');
    handleLoadingScreen();
    initializeSite();
});

// Fallback loading screen removal
setTimeout(() => {
    const loadingScreen = document.querySelector('.loading-screen');
    if (loadingScreen && loadingScreen.parentNode) {
        console.log('Fallback: Removing loading screen');
        handleLoadingScreen();
    }
}, 3000);

console.log('VynAura script loaded successfully!');

// =============================================
// LOGIN PAGE FUNCTIONALITY (Only for login.html)
// =============================================

const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

if (signUpButton && signInButton && container) {
    signUpButton.addEventListener('click', () => {
        container.classList.add('right-panel-active');
    });

    signInButton.addEventListener('click', () => {
        container.classList.remove('right-panel-active');
    });
}
// =============================================
// ENHANCED DEMO HUB WITH MODERN POPUP
// =============================================

function initializeEnhancedDemoHub() {
    const featureCards = document.querySelectorAll('.feature-card-compact');
    const demoModal = document.getElementById('demoModalModern');
    const closeModal = document.getElementById('closeModalModern');
    const modalBody = document.getElementById('modalBodyModern');
    
    // Enhanced feature content for modern popups
    const featureContent = {
        voice: `
            
            
            <div class="modal-body-modern">
                <div class="glasses-preview-modern">
                    <div class="glasses-display-text" id="voiceGlassesDisplayModern">
                        VYNAURA READY<br>
                        <span style="font-size: 0.8em; opacity: 0.7;">Waiting for voice input...</span>
                    </div>
                </div>
                
                <div class="control-group-modern">
                    <button class="modal-btn-modern" id="startVoiceBtnModern">
                        <i class="fas fa-microphone"></i>
                        Start Voice Recognition
                    </button>
                    <div class="output-display-modern" id="voiceOutputModern">
                        <i>Your speech will be transcribed here in real-time...</i>
                    </div>
                    <div class="status-indicator-modern" id="voiceStatusModern">
                        <i class="fas fa-circle" style="color: #10b981; font-size: 0.7em;"></i>
                        Ready to listen
                    </div>
                </div>
                
                <div class="demo-tips-modern">
                    <strong>💡 Pro Tips:</strong>
                    <div class="tips-modern">
                        <span>"Hello VynAura, what's the weather today?"</span>
                        <span>"Remind me to call John at 3 PM"</span>
                        <span>"Navigate to the nearest coffee shop"</span>
                    </div>
                </div>
            </div>
        `,
        
        speech: `
           
            
            <div class="modal-body-modern">
                <div class="glasses-preview-modern">
                    <div class="glasses-display-text" id="speechGlassesDisplayModern">
                        VYNAURA READY<br>
                        <span style="font-size: 0.8em; opacity: 0.7;">Text will appear when spoken</span>
                    </div>
                </div>
                
                <div class="control-group-modern">
                    <textarea class="demo-input-modern" id="textInputModern" 
                              placeholder="Type your message here..." 
                              rows="3">Hello! I'm your VynAura smart glasses assistant. How can I help you today?</textarea>
                    <button class="modal-btn-modern" id="speakBtnModern">
                        <i class="fas fa-volume-up"></i>
                        Speak Through Glasses
                    </button>
                    <div class="status-indicator-modern" id="speechStatusModern">
                        <i class="fas fa-circle" style="color: #10b981; font-size: 0.7em;"></i>
                        Ready to convert text to speech
                    </div>
                </div>
            </div>
        `,
        
        alarm: `
           
            
            <div class="modal-body-modern">
                <div class="glasses-preview-modern">
                    <div class="glasses-display-text" id="alarmGlassesDisplayModern">
                        VYNAURA READY<br>
                        <span style="font-size: 0.8em; opacity: 0.7;">No active alarms</span>
                    </div>
                </div>
                
                <div class="control-group-modern">
                    <input type="text" class="demo-input-modern" id="alarmMessageModern" 
                           placeholder="What should I remind you about?" 
                           value="Team meeting starting soon">
                    
                    <div style="display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: center;">
                        <input type="number" class="demo-input-modern" id="alarmSecondsModern" 
                               value="10" min="1" max="60">
                        <span style="font-size: 0.9rem; opacity: 0.8;">seconds</span>
                    </div>
                    
                    <button class="modal-btn-modern" id="setAlarmBtnModern">
                        <i class="fas fa-bell"></i>
                        Set Smart Alarm
                    </button>
                    
                    <div class="status-indicator-modern" id="alarmStatusModern">
                        <i class="fas fa-circle" style="color: #6b7280; font-size: 0.7em;"></i>
                        No alarms set
                    </div>
                </div>
                
                <div class="demo-tips-modern">
                    <strong>🎯 Smart Features:</strong>
                    <div class="tips-modern">
                        <span>Alarms appear in your field of vision</span>
                        <span>Gentle audio cues through bone conduction</span>
                        <span>Smart dismissal with voice or gesture</span>
                    </div>
                </div>
            </div>
        `
    };
    
    // Open modal when clicking feature cards
    featureCards.forEach(card => {
        card.addEventListener('click', function() {
            const feature = this.getAttribute('data-feature');
            if (featureContent[feature]) {
                modalBody.innerHTML = featureContent[feature];
                demoModal.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                // Initialize the specific feature
                setTimeout(() => {
                    if (feature === 'voice') {
                        initializeVoiceDemoModern();
                    } else if (feature === 'speech') {
                        initializeSpeechDemoModern();
                    } else if (feature === 'alarm') {
                        initializeAlarmDemoModern();
                    }
                }, 100);
            }
        });
    });
    
    // Close modal handlers
    function closeModalHandler() {
        demoModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Stop any ongoing processes
        if (window.currentRecognition) {
            window.currentRecognition.stop();
            window.currentRecognition = null;
        }
        if (window.currentAlarm) {
            clearTimeout(window.currentAlarm);
            window.currentAlarm = null;
        }
        if (window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', closeModalHandler);
    }
    
    demoModal.addEventListener('click', function(e) {
        if (e.target === demoModal) {
            closeModalHandler();
        }
    });
    
    // Enhanced Voice to Text Demo
    function initializeVoiceDemoModern() {
        const startBtn = document.getElementById('startVoiceBtnModern');
        const voiceOutput = document.getElementById('voiceOutputModern');
        const voiceStatus = document.getElementById('voiceStatusModern');
        const glassesDisplay = document.getElementById('voiceGlassesDisplayModern');
        
        if (!startBtn) return;
        
        let isListening = false;
        
        startBtn.addEventListener('click', function() {
            if (!isListening && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
                const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
                const recognition = new Recognition();
                recognition.continuous = true;
                recognition.interimResults = true;
                recognition.lang = 'en-US';
                
                recognition.start();
                window.currentRecognition = recognition;
                isListening = true;
                
                // Update UI
                startBtn.classList.add('listening');
                startBtn.innerHTML = '<i class="fas fa-stop"></i> Stop Listening';
                voiceStatus.innerHTML = '<i class="fas fa-circle" style="color: #ef4444; font-size: 0.7em;"></i> Listening... Speak now';
                glassesDisplay.innerHTML = '🎤 LISTENING<br><span style="font-size: 0.7em; opacity: 0.7;">Speak clearly into your glasses</span>';
                
                recognition.onresult = function(event) {
                    let finalTranscript = '';
                    let interimTranscript = '';
                    
                    for (let i = event.resultIndex; i < event.results.length; i++) {
                        const transcript = event.results[i][0].transcript;
                        if (event.results[i].isFinal) {
                            finalTranscript += transcript;
                        } else {
                            interimTranscript += transcript;
                        }
                    }
                    
                    if (interimTranscript) {
                        voiceOutput.innerHTML = `<em>${interimTranscript}</em>`;
                    }
                    
                    if (finalTranscript) {
                        voiceOutput.textContent = finalTranscript;
                        glassesDisplay.innerHTML = `💬 TRANSCRIBED:<br>${finalTranscript}`;
                    }
                };
                
                recognition.onerror = function(event) {
                    console.error('Speech recognition error', event.error);
                    voiceStatus.innerHTML = '<i class="fas fa-circle" style="color: #ef4444; font-size: 0.7em;"></i> Error: ' + event.error;
                };
                
                recognition.onend = function() {
                    if (isListening) {
                        recognition.start();
                    }
                };
                
            } else if (isListening) {
                // Stop listening
                if (window.currentRecognition) {
                    window.currentRecognition.stop();
                }
                isListening = false;
                startBtn.classList.remove('listening');
                startBtn.innerHTML = '<i class="fas fa-microphone"></i> Start Voice Recognition';
                voiceStatus.innerHTML = '<i class="fas fa-circle" style="color: #10b981; font-size: 0.7em;"></i> Ready to listen';
                glassesDisplay.innerHTML = 'VYNAURA READY<br><span style="font-size: 0.8em; opacity: 0.7;">Voice input stopped</span>';
            } else {
                voiceStatus.innerHTML = '<i class="fas fa-circle" style="color: #f59e0b; font-size: 0.7em;"></i> Voice recognition not supported in this browser';
            }
        });
    }
    
    // Enhanced Text to Speech Demo
    function initializeSpeechDemoModern() {
        const speakBtn = document.getElementById('speakBtnModern');
        const textInput = document.getElementById('textInputModern');
        const speechStatus = document.getElementById('speechStatusModern');
        const glassesDisplay = document.getElementById('speechGlassesDisplayModern');
        
        if (!speakBtn) return;
        
        speakBtn.addEventListener('click', function() {
            const text = textInput.value.trim() || "Hello! I'm your VynAura smart glasses assistant.";
            
            if ('speechSynthesis' in window) {
                // Cancel any ongoing speech
                window.speechSynthesis.cancel();
                
                const utterance = new SpeechSynthesisUtterance(text);
                utterance.rate = 0.9;
                utterance.pitch = 1.0;
                utterance.volume = 0.8;
                
                // Update display
                glassesDisplay.innerHTML = `🔊 SPEAKING:<br>"${text.substring(0, 30)}${text.length > 30 ? '...' : ''}"`;
                speechStatus.innerHTML = '<i class="fas fa-circle" style="color: #3b82f6; font-size: 0.7em;"></i> Speaking through glasses...';
                speakBtn.disabled = true;
                speakBtn.innerHTML = '<i class="fas fa-volume-mute"></i> Speaking...';
                
                utterance.onstart = function() {
                    glassesDisplay.style.animation = 'pulse 2s infinite';
                };
                
                utterance.onend = function() {
                    speechStatus.innerHTML = '<i class="fas fa-circle" style="color: #10b981; font-size: 0.7em;"></i> Ready to speak';
                    speakBtn.disabled = false;
                    speakBtn.innerHTML = '<i class="fas fa-volume-up"></i> Speak Through Glasses';
                    glassesDisplay.innerHTML = 'VYNAURA READY<br><span style="font-size: 0.8em; opacity: 0.7;">Audio complete</span>';
                    glassesDisplay.style.animation = 'none';
                };
                
                window.speechSynthesis.speak(utterance);
            } else {
                speechStatus.innerHTML = '<i class="fas fa-circle" style="color: #ef4444; font-size: 0.7em;"></i> Text-to-speech not supported';
            }
        });
    }
    
    // Enhanced Alarm Demo
    function initializeAlarmDemoModern() {
        const setAlarmBtn = document.getElementById('setAlarmBtnModern');
        const alarmMessage = document.getElementById('alarmMessageModern');
        const alarmSeconds = document.getElementById('alarmSecondsModern');
        const alarmStatus = document.getElementById('alarmStatusModern');
        const glassesDisplay = document.getElementById('alarmGlassesDisplayModern');
        
        if (!setAlarmBtn) return;
        
        setAlarmBtn.addEventListener('click', function() {
            const message = alarmMessage.value.trim() || "Smart reminder from VynAura!";
            const seconds = parseInt(alarmSeconds.value) || 10;
            
            // Clear existing alarm
            if (window.currentAlarm) {
                clearTimeout(window.currentAlarm);
                window.currentAlarm = null;
            }
            
            // Set new alarm
            alarmStatus.innerHTML = `<i class="fas fa-circle" style="color: #f59e0b; font-size: 0.7em;"></i> Alarm set: "${message}" in ${seconds} seconds`;
            glassesDisplay.innerHTML = `⏰ ALARM SET<br>${seconds}s - "${message}"`;
            
            // Add countdown animation
            let countdown = seconds;
            const countdownInterval = setInterval(() => {
                countdown--;
                if (countdown > 0) {
                    glassesDisplay.innerHTML = `⏰ ALARM SET<br>${countdown}s - "${message}"`;
                }
            }, 1000);
            
            window.currentAlarm = setTimeout(() => {
                clearInterval(countdownInterval);
                
                // Trigger alarm
                glassesDisplay.innerHTML = `🚨 ALARM!<br>${message}`;
                glassesDisplay.style.animation = 'blink 1s infinite';
                alarmStatus.innerHTML = '<i class="fas fa-circle" style="color: #ef4444; font-size: 0.7em;"></i> Alarm triggered!';
                
                // Speak the alarm
                const utterance = new SpeechSynthesisUtterance(`Alarm: ${message}`);
                utterance.rate = 0.8;
                window.speechSynthesis.speak(utterance);
                
                // Auto reset after 8 seconds
                setTimeout(() => {
                    glassesDisplay.innerHTML = 'VYNAURA READY<br><span style="font-size: 0.8em; opacity: 0.7;">Alarm complete</span>';
                    glassesDisplay.style.animation = 'none';
                    alarmStatus.innerHTML = '<i class="fas fa-circle" style="color: #6b7280; font-size: 0.7em;"></i> No alarms set';
                }, 8000);
                
            }, seconds * 1000);
        });
    }
}

// Initialize enhanced demo hub when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeEnhancedDemoHub();
});



// =============================================
// RETURN TO MAIN SITE FUNCTION
// =============================================

function returnToMainSite() {
    // Show all the regular site sections
    const mainHero = document.querySelector('.hero');
    const featuresSection = document.querySelector('.features-show-more');
    const signinCta = document.getElementById('signin-cta');
    const reviewsSection = document.querySelector('.reviews');
    const downloadSection = document.querySelector('.download');
    
    // Hide dashboard sections
    const userDashboard = document.getElementById('userDashboard');
    const customizeSection = document.getElementById('customize');
    
    // Show regular site
    if (mainHero) mainHero.style.display = 'block';
    if (featuresSection) featuresSection.style.display = 'block';
    if (signinCta) signinCta.style.display = 'block';
    if (reviewsSection) reviewsSection.style.display = 'block';
    if (downloadSection) downloadSection.style.display = 'block';
    
    // Hide dashboard
    if (userDashboard) userDashboard.style.display = 'none';
    if (customizeSection) customizeSection.style.display = 'none';
    
    // Switch navigation back to regular (but keep user logged in)
    const regularNav = document.getElementById('regularNav');
    const dashboardNav = document.getElementById('dashboardNav');
    
    if (regularNav) regularNav.style.display = 'flex';
    if (dashboardNav) dashboardNav.style.display = 'none';
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    return false; // Prevent default link behavior
}
// =============================================
// NAVIGATION SWITCHING BASED ON AUTH STATUS
// =============================================

function updateNavigationForAuth(user) {
    const regularNav = document.getElementById('regularNav');
    const dashboardNav = document.getElementById('dashboardNav');
    const signInBtn = document.getElementById('signInBtn');
    const userStatus = document.getElementById('userStatus');
    const userName = document.getElementById('userName');
    
    if (user && user.isLoggedIn) {
        // User is logged in - show dashboard nav, hide regular nav
        if (regularNav) regularNav.style.display = 'none';
        if (dashboardNav) dashboardNav.style.display = 'flex';
        if (signInBtn) signInBtn.style.display = 'none';
        if (userStatus) {
            userStatus.style.display = 'flex';
            if (userName) {
                userName.textContent = user.name || user.email.split('@')[0];
            }
        }
    } else {
        // User is logged out - show regular nav, hide dashboard nav
        if (regularNav) regularNav.style.display = 'flex';
        if (dashboardNav) dashboardNav.style.display = 'none';
        if (signInBtn) signInBtn.style.display = 'flex';
        if (userStatus) userStatus.style.display = 'none';
    }
}

// Update the checkUserAuth function to include navigation switching
function checkUserAuth() {
    const user = JSON.parse(localStorage.getItem('vynaura_user') || 'null');
    const customizeSection = document.getElementById('customize');
    const signinCta = document.getElementById('signin-cta');
    const userDashboard = document.getElementById('userDashboard');
    const mainHero = document.querySelector('.hero');
    const featuresSection = document.querySelector('.features-show-more');
    const reviewsSection = document.querySelector('.reviews');
    const downloadSection = document.querySelector('.download');
    
    // Update navigation first
    updateNavigationForAuth(user);
    
    if (user && user.isLoggedIn) {
        // User is logged in - SHOW DASHBOARD VIEW
        console.log('User logged in, showing dashboard view');
        
        // Show user elements
        if (userDashboard) userDashboard.style.display = 'block';
        if (customizeSection) customizeSection.style.display = 'block';
        
        // Hide regular site sections
        if (mainHero) mainHero.style.display = 'none';
        if (featuresSection) featuresSection.style.display = 'none';
        if (signinCta) signinCta.style.display = 'none';
        if (reviewsSection) reviewsSection.style.display = 'none';
        if (downloadSection) downloadSection.style.display = 'none';
        
        // Update user info
        updateUserDashboard(user);
        
    } else {
        // User is logged out - SHOW REGULAR SITE VIEW
        console.log('User logged out, showing regular site');
        
        // Show regular sections
        if (mainHero) mainHero.style.display = 'block';
        if (featuresSection) featuresSection.style.display = 'block';
        if (signinCta) signinCta.style.display = 'block';
        if (reviewsSection) reviewsSection.style.display = 'block';
        if (downloadSection) downloadSection.style.display = 'block';
        
        // Hide user elements
        if (userDashboard) userDashboard.style.display = 'none';
        if (customizeSection) customizeSection.style.display = 'none';
    }
}

// =============================================
// RETURN TO MAIN SITE FUNCTION
// =============================================

function returnToMainSite() {
    // Show all the regular site sections
    const mainHero = document.querySelector('.hero');
    const featuresSection = document.querySelector('.features-show-more');
    const signinCta = document.getElementById('signin-cta');
    const reviewsSection = document.querySelector('.reviews');
    const downloadSection = document.querySelector('.download');
    
    // Hide dashboard sections
    const userDashboard = document.getElementById('userDashboard');
    const customizeSection = document.getElementById('customize');
    
    // Show regular site
    if (mainHero) mainHero.style.display = 'block';
    if (featuresSection) featuresSection.style.display = 'block';
    if (signinCta) signinCta.style.display = 'block';
    if (reviewsSection) reviewsSection.style.display = 'block';
    if (downloadSection) downloadSection.style.display = 'block';
    
    // Hide dashboard
    if (userDashboard) userDashboard.style.display = 'none';
    if (customizeSection) customizeSection.style.display = 'none';
    
    // Switch navigation back to regular (but keep user logged in)
    const regularNav = document.getElementById('regularNav');
    const dashboardNav = document.getElementById('dashboardNav');
    
    if (regularNav) regularNav.style.display = 'flex';
    if (dashboardNav) dashboardNav.style.display = 'none';
    
    // Scroll to top
    window.scrollTo(0, 0);
    
    return false; // Prevent default link behavior
}

// =============================================
// UPDATED MOBILE MENU FOR DUAL NAVIGATION
// =============================================

function initializeMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navOverlay = document.querySelector('.nav-overlay');
    const regularNav = document.getElementById('regularNav');
    const dashboardNav = document.getElementById('dashboardNav');

    if (!menuToggle || !navOverlay) return;

    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.classList.toggle('active');
        navOverlay.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', isExpanded);
        
        // Show the appropriate navigation based on auth status
        const user = JSON.parse(localStorage.getItem('vynaura_user') || 'null');
        if (user && user.isLoggedIn) {
            dashboardNav.classList.toggle('active');
            regularNav.classList.remove('active');
        } else {
            regularNav.classList.toggle('active');
            dashboardNav.classList.remove('active');
        }
    });

    // Close menu when clicking overlay
    navOverlay.addEventListener('click', () => {
        closeMobileMenu(menuToggle, regularNav, dashboardNav, navOverlay);
    });

    // Close menu when clicking links (both navigations)
    [regularNav, dashboardNav].forEach(nav => {
        if (nav) {
            nav.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    closeMobileMenu(menuToggle, regularNav, dashboardNav, navOverlay);
                });
            });
        }
    });
}

function closeMobileMenu(menuToggle, regularNav, dashboardNav, navOverlay) {
    regularNav.classList.remove('active');
    dashboardNav.classList.remove('active');
    menuToggle.classList.remove('active');
    navOverlay.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
}

// =============================================
// UPDATE LOGOUT FUNCTION
// =============================================

function logout() {
    // Remove user data
    localStorage.removeItem('vynaura_user');
    sessionStorage.removeItem('vynaura_user');
    
    // Update navigation to show logged out state
    updateNavigationForAuth(null);
    
    // Reload to show regular site
    window.location.href = 'index.html';
}