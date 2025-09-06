// HAGO Game Interface JavaScript với Swiper.js - Mobile Optimized
document.addEventListener('DOMContentLoaded', function() {
    console.log('HAGO Game Interface với Swiper.js đã được tải thành công!');
    
    // Mobile detection
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // Add mobile class to body
    if (isMobile) {
        document.body.classList.add('mobile-device');
    }
    
    if (isTouch) {
        document.body.classList.add('touch-device');
    }
    
    // Initialize Swiper
    let swiper;
    
    function initSwiper() {
        swiper = new Swiper('.swiper-container', {
            // Basic settings
            direction: 'horizontal',
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
            },
            
            // Pagination
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
                bulletClass: 'swiper-pagination-bullet',
                bulletActiveClass: 'swiper-pagination-bullet-active',
            },
            
            // Mousewheel control
            mousewheel: {
                invert: false,
                sensitivity: 1,
                releaseOnEdges: true,
            },
            
            // Touch/Swipe settings
            touchRatio: 1,
            touchAngle: 45,
            grabCursor: true,
            
            // Speed settings
            speed: 500,
            
            // Effect settings
            effect: 'slide',
            
            // Responsive breakpoints
            breakpoints: {
                320: {
                    slidesPerView: 1,
                    spaceBetween: 0,
                },
                768: {
                    slidesPerView: 1,
                    spaceBetween: 0,
                },
                1024: {
                    slidesPerView: 1,
                    spaceBetween: 0,
                },
            },
            
            // Events
            on: {
                init: function () {
                    console.log('Swiper initialized');
                },
                slideChange: function () {
                    console.log('Slide changed to:', this.activeIndex);
                },
                autoplayStart: function () {
                    console.log('Autoplay started');
                },
                autoplayStop: function () {
                    console.log('Autoplay stopped');
                },
            }
        });
    }
    
    // Initialize Swiper
    initSwiper();
    
    // Lấy các element cần thiết
    const rechargeBtn = document.querySelector('._1zFXLo1u');
    const nobleBtn = document.querySelector('.R0bI2Wcf');
    const menuBtn = document.querySelector('#burger');
    const downloadBtns = document.querySelectorAll('._3-sji6vS');
    
    // Xử lý sự kiện Recharge button
    if (rechargeBtn) {
        rechargeBtn.addEventListener('click', function() {
            // Hiệu ứng loading
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Recharging...';
            this.disabled = true;
            
            // Simulate recharge process
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                
                // Hiệu ứng thành công
                this.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
                setTimeout(() => {
                    this.style.background = 'linear-gradient(90deg, #ffda73, #ffee27 97%)';
                }, 1000);
                
                // Recharge completed
            }, 2000);
        });
    }
    
    // Xử lý sự kiện Noble button
    if (nobleBtn) {
        nobleBtn.addEventListener('click', function() {
            // Hiệu ứng loading
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-crown fa-spin"></i> Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                // Noble features opened
            }, 1500);
        });
    }
    
    // Xử lý sự kiện Menu button (Burger Menu)
    if (menuBtn) {
        menuBtn.addEventListener('click', function() {
            openSidebar();
        });
    }
    
    // Sidebar functionality
    const sidebarMenu = document.getElementById('sidebarMenu');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const sidebarClose = document.getElementById('sidebarClose');
    
    function openSidebar() {
        if (sidebarMenu && sidebarOverlay) {
            sidebarMenu.classList.add('active');
            sidebarOverlay.classList.add('active');
            document.body.classList.add('sidebar-open');
            
            // Animate burger button
            const burger = document.getElementById('burger');
            if (burger) {
                burger.classList.add('active');
            }
        }
    }
    
    function closeSidebar() {
        if (sidebarMenu && sidebarOverlay) {
            sidebarMenu.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            document.body.classList.remove('sidebar-open');
            
            // Reset burger button
            const burger = document.getElementById('burger');
            if (burger) {
                burger.classList.remove('active');
            }
        }
    }
    
    // Close sidebar events
    if (sidebarClose) {
        sidebarClose.addEventListener('click', closeSidebar);
    }
    
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', closeSidebar);
    }
    
    // Close sidebar on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidebarMenu && sidebarMenu.classList.contains('active')) {
            closeSidebar();
        }
    });
    
    // Handle sidebar navigation items
    const sidebarNavItems = document.querySelectorAll('.sidebar-nav-item');
    sidebarNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const itemText = this.querySelector('span').textContent;
            // Menu item selected
            closeSidebar();
        });
    });
    
    // Handle language selector dropdown
    const languageSelector = document.querySelector('.language-selector');
    const languageCurrent = document.getElementById('languageCurrent');
    const languageDropdown = document.getElementById('languageDropdown');
    const languageOptions = document.querySelectorAll('.language-option');
    
    if (languageCurrent && languageDropdown) {
        // Toggle dropdown
        languageCurrent.addEventListener('click', function(e) {
            e.stopPropagation();
            languageSelector.classList.toggle('active');
        });
        
        // Handle language selection
        languageOptions.forEach(option => {
            option.addEventListener('click', function(e) {
                e.stopPropagation();
                
                // Remove active class from all options
                languageOptions.forEach(opt => opt.classList.remove('active'));
                
                // Add active class to selected option
                this.classList.add('active');
                
                // Update current language display
                const selectedLanguage = this.querySelector('span').textContent;
                const currentSpan = languageCurrent.querySelector('span');
                currentSpan.textContent = selectedLanguage;
                
                // Get language code
                const langCode = this.getAttribute('data-lang');
                
                // Close dropdown
                languageSelector.classList.remove('active');
                
                // Language changed
                
                // Here you can add logic to actually change the language
                console.log('Language changed to:', langCode, selectedLanguage);
            });
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!languageSelector.contains(e.target)) {
                languageSelector.classList.remove('active');
            }
        });
        
        // Set initial active language (English)
        const englishOption = document.querySelector('.language-option[data-lang="en"]');
        if (englishOption) {
            englishOption.classList.add('active');
        }
    }
    
    // Handle social media links
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            const iconClass = this.querySelector('i').className;
            let platform = 'Social Media';
            
            if (iconClass.includes('instagram')) platform = 'Instagram';
            else if (iconClass.includes('facebook')) platform = 'Facebook';
            else if (iconClass.includes('twitter')) platform = 'Twitter';
            
            // Social media opened
        });
    });
    
    // Xử lý download buttons
    downloadBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            const platforms = ['Google Play', 'APK', 'HUAWEI AppGallery'];
            const platform = platforms[index] || 'Download';
            
            // Hiệu ứng loading
            const originalContent = this.innerHTML;
            this.innerHTML = '<div class="download-btn-content"><div class="btn-icon">⏳</div><div class="btn-text"><div class="btn-title">Downloading...</div><div class="btn-subtitle">Please wait</div></div></div>';
            this.disabled = true;
            
            // Thêm hiệu ứng loading
            this.style.animation = 'pulse 1s infinite';
            
            setTimeout(() => {
                this.innerHTML = originalContent;
                this.disabled = false;
                this.style.animation = '';
                // Download completed
            }, 2000);
        });
    });
    
    // Swiper functionality for single slide
    const swiperContainer = document.querySelector('.swiper-container');
    if (swiperContainer) {
        swiperContainer.addEventListener('mouseenter', () => {
            if (swiper && swiper.autoplay) {
                swiper.autoplay.stop();
            }
        });
        
        swiperContainer.addEventListener('mouseleave', () => {
            if (swiper && swiper.autoplay) {
                swiper.autoplay.start();
            }
        });
    }
    
    // Handle visibility change to pause/resume autoplay
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (swiper && swiper.autoplay) {
                swiper.autoplay.stop();
            }
        } else {
            if (swiper && swiper.autoplay) {
                swiper.autoplay.start();
            }
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        // Don't interfere with sidebar keyboard handling
        if (sidebarMenu && sidebarMenu.classList.contains('active')) {
            return;
        }
        
        if (!swiper) return;
        
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            swiper.slidePrev();
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            swiper.slideNext();
        }
    });
    
    // Sticky Header functionality
    const header = document.querySelector('._1nkYhCTp');
    let lastScrollTop = 0;
    let ticking = false;
    
    function updateHeader() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            // Add sticky class when scrolled down
            if (!header.classList.contains('sticky')) {
                header.classList.add('sticky');
                document.body.classList.add('header-sticky');
            }
        } else {
            // Remove sticky class when at top
            if (header.classList.contains('sticky')) {
                header.classList.remove('sticky');
                document.body.classList.remove('header-sticky');
            }
        }
        
        lastScrollTop = scrollTop;
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateHeader);
            ticking = true;
        }
    }
    
    // Add scroll event listener
    window.addEventListener('scroll', requestTick, { passive: true });
    
    // Utility functions
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        
        .mobile-device .swiper-container {
            touch-action: pan-y;
        }
        
        .touch-device ._3-sji6vS {
            -webkit-tap-highlight-color: rgba(0,0,0,0.1);
        }
        
        /* Custom Swiper Styles */
        .swiper-pagination {
            position: relative;
            margin-top: 0.2rem;
        }
        
        .swiper-pagination-bullet {
            background: #8f8f85;
            opacity: 1;
            transition: all 0.3s ease;
        }
        
        .swiper-pagination-bullet-active {
            background: #fff5c9;
            border: 0.05rem solid #ffe05d;
            transform: scale(1.2);
        }
        
        /* Hover effects */
        ._3-sji6vS:hover {
            transform: scale(1.05);
            transition: transform 0.3s ease;
        }
        
        .zPi5mcCD:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0,0,0,0.2);
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
    
    // Add performance monitoring
    if ('performance' in window) {
        window.addEventListener('load', () => {
            const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
            console.log(`Page load time: ${loadTime}ms`);
        });
    }
    
    // Add service worker registration for PWA capabilities
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered: ', registration);
                })
                .catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }
    
    console.log('Tất cả tính năng HAGO Swiper đã được khởi tạo!');
});

// Add global error handling
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});

// Add unhandled promise rejection handling
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
});