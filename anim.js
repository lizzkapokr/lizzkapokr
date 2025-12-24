
function setupButtonAnimations() {
    const subscribeBtn = document.getElementById('subscribeBtn');
    if (subscribeBtn) {
        const originalClickHandler = subscribeBtn.onclick;
        
        subscribeBtn.addEventListener('mouseenter', () => {
            anime({
                targets: subscribeBtn,
                scale: 1.05,
                boxShadow: '0 8px 25px rgba(0,0,0,0.4)',
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        subscribeBtn.addEventListener('mouseleave', () => {
            anime({
                targets: subscribeBtn,
                scale: 1,
                boxShadow: '0 5px 15px rgba(0,0,0,0.3)',
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        subscribeBtn.addEventListener('mousedown', () => {
            anime({
                targets: subscribeBtn,
                scale: 0.95,
                duration: 150,
                easing: 'easeOutQuad'
            });
        });
        
        subscribeBtn.addEventListener('mouseup', () => {
            anime({
                targets: subscribeBtn,
                scale: 1.05,
                duration: 150,
                easing: 'easeOutQuad'
            });
        });
        
        if (originalClickHandler) {
            subscribeBtn.onclick = originalClickHandler;
        }
    }
    
    const closePopupBtn = document.getElementById('closePopup');
    if (closePopupBtn) {
        closePopupBtn.addEventListener('mouseenter', () => {
            anime({
                targets: closePopupBtn,
                scale: 1.05,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
        
        closePopupBtn.addEventListener('mouseleave', () => {
            anime({
                targets: closePopupBtn,
                scale: 1,
                duration: 200,
                easing: 'easeOutQuad'
            });
        });
        
        closePopupBtn.addEventListener('mousedown', () => {
            anime({
                targets: closePopupBtn,
                scale: 0.95,
                duration: 100,
                easing: 'easeOutQuad'
            });
        });
    }
    
    const navLinks = document.querySelectorAll('.main-nav a, .page-selector a');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            anime({
                targets: link,
                translateY: -3,
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                duration: 250,
                easing: 'easeOutQuad'
            });
        });
        
        link.addEventListener('mouseleave', () => {
            anime({
                targets: link,
                translateY: 0,
                backgroundColor: link.classList.contains('page-selector') ? 
                    'rgba(58, 90, 100, 0.7)' : 'transparent',
                duration: 250,
                easing: 'easeOutQuad'
            });
        });
        
        link.addEventListener('mousedown', () => {
            anime({
                targets: link,
                scale: 0.95,
                duration: 100,
                easing: 'easeOutQuad'
            });
        });
        
        link.addEventListener('mouseup', () => {
            anime({
                targets: link,
                scale: 1,
                duration: 100,
                easing: 'easeOutQuad'
            });
        });
    });
    
    const bioItems = document.querySelectorAll('.bio-item');
    bioItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            anime({
                targets: item,
                translateY: -5,
                boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
                duration: 400,
                easing: 'easeOutQuad'
            });
        });
        
        item.addEventListener('mouseleave', () => {
            anime({
                targets: item,
                translateY: 0,
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                duration: 400,
                easing: 'easeOutQuad'
            });
        });
    });
}

function setupPopupAnimation() {
    const popup = document.getElementById('popup');
    const popupContent = document.querySelector('.popup-content');
    
    if (!popup || !popupContent) return;
    
    window.showPopupWithAnimation = function(text) {
        const popupText = document.getElementById('popupText');
        if (popupText) {
            popupText.innerText = text;
        }
        
        popup.style.display = 'flex';
        
        anime({
            targets: popupContent,
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 400,
            easing: 'spring(1, 80, 10, 0)'
        });
        
        anime({
            targets: popup,
            backgroundColor: ['rgba(0,0,0,0)', 'rgba(0,0,0,0.7)'],
            duration: 400,
            easing: 'easeOutQuad'
        });
    };
    
    window.closePopupWithAnimation = function() {
        anime({
            targets: popupContent,
            scale: 0.8,
            opacity: 0,
            duration: 300,
            easing: 'easeInQuad',
            complete: () => {
                popup.style.display = 'none';
            }
        });
        
        anime({
            targets: popup,
            backgroundColor: ['rgba(0,0,0,0.7)', 'rgba(0,0,0,0)'],
            duration: 300,
            easing: 'easeInQuad'
        });
    };
    
    const closeBtn = document.getElementById('closePopup');
    if (closeBtn) {
        const originalCloseHandler = closeBtn.onclick;
        closeBtn.onclick = function(e) {
            e.preventDefault();
            window.closePopupWithAnimation();
        };
    }
    
    popup.addEventListener('click', (e) => {
        if (e.target === popup) {
            window.closePopupWithAnimation();
        }
    });
}


function setupScrollAnimations() {
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85
        );
    }
    
    const animatedElements = document.querySelectorAll('.bio-item, .video-container, .subscribe-box, table');
    
    function animateOnScroll() {
        animatedElements.forEach(el => {
            if (isElementInViewport(el) && !el.classList.contains('animated')) {
                anime({
                    targets: el,
                    translateY: [50, 0],
                    opacity: [0, 1],
                    duration: 800,
                    easing: 'easeOutCubic',
                    delay: anime.stagger(100, {start: 100})
                });
                el.classList.add('animated');
            }
        });
    }
    
    window.addEventListener('scroll', animateOnScroll);
    window.addEventListener('load', animateOnScroll);
}

function setupLogoAnimation() {
    const logo = document.querySelector('.site-logo');
    if (!logo) return;
    
    logo.addEventListener('mouseenter', () => {
        anime({
            targets: logo,
            rotateY: 360,
            scale: 1.1,
            duration: 800,
            easing: 'easeOutCubic'
        });
    });
    
    logo.addEventListener('mouseleave', () => {
        anime({
            targets: logo,
            rotateY: 0,
            scale: 1,
            duration: 400,
            easing: 'easeOutQuad'
        });
    });
}

function setupFormAnimations() {
    const formInputs = document.querySelectorAll('.subscribe-box input, .subscribe-box select');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            anime({
                targets: input,
                borderColor: 'rgba(255, 255, 255, 0.4)',
                boxShadow: '0 0 0 3px rgba(255, 255, 255, 0.1)',
                scale: 1.02,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        input.addEventListener('blur', () => {
            anime({
                targets: input,
                borderColor: 'rgba(255, 255, 255, 0.2)',
                boxShadow: '0 0 0 0 rgba(255, 255, 255, 0.1)',
                scale: 1,
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
        
        if (input.type === 'text') {
            input.addEventListener('input', () => {
                if (input.value.length > 0) {
                    anime({
                        targets: input,
                        backgroundColor: 'rgba(58, 90, 100, 0.9)',
                        duration: 200,
                        easing: 'easeOutQuad'
                    });
                } else {
                    anime({
                        targets: input,
                        backgroundColor: 'rgba(58, 90, 100, 0.7)',
                        duration: 200,
                        easing: 'easeOutQuad'
                    });
                }
            });
        }
    });
    
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', () => {
            const label = radio.parentElement;
            anime({
                targets: label,
                scale: [1, 1.1, 1],
                duration: 300,
                easing: 'easeOutQuad'
            });
        });
    });
    
    const select = document.getElementById('userType');
    if (select) {
        select.addEventListener('change', () => {
            anime({
                targets: select,
                rotateX: [0, 10, 0],
                duration: 400,
                easing: 'easeOutQuad'
            });
        });
    }
}

function setupPageLoadAnimation() {
    anime({
        targets: '.section-title',
        translateY: [30, 0],
        opacity: [0, 1],
        duration: 800,
        delay: anime.stagger(200),
        easing: 'easeOutCubic'
    });
    
    anime({
        targets: '.text-block',
        translateY: [50, 0],
        opacity: [0, 1],
        duration: 1000,
        delay: 400,
        easing: 'easeOutCubic'
    });
}


function setupFormHandler() {
    const subscribeBtn = document.getElementById('subscribeBtn');
    const popup = document.getElementById('popup');
    const popupText = document.getElementById('popupText');
    
    if (!subscribeBtn || !popup || !popupText) return;
    
    subscribeBtn.onclick = null;
    
    subscribeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('subName').value.trim();
        const type = document.getElementById('userType').value;
        const genderInput = document.querySelector('input[name="gender"]:checked');
        
        if (!name) {
            popupText.innerText = "Пожалуйста, введите имя!";
            window.showPopupWithAnimation(popupText.innerText);
            return;
        }

        if (!genderInput) {
            popupText.innerText = "Пожалуйста, выберите пол!";
            window.showPopupWithAnimation(popupText.innerText);
            return;
        }
        
        const gender = genderInput.value;
        popupText.innerText = `Благодарим за подписку, ${name}!\nВаш статус: ${type}\nПол: ${gender}.`;
        window.showPopupWithAnimation(popupText.innerText);
    });
}


document.addEventListener('DOMContentLoaded', function() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        button, .subscribe-btn {
            position: relative;
            overflow: hidden;
        }
        
        .main-nav a,
        .page-selector a,
        .bio-item,
        .subscribe-box,
        .video-container,
        table {
            transition: none !important;
        }
        
        a:focus, button:focus, input:focus, select:focus {
            outline: 2px solid rgba(255, 255, 255, 0.5);
            outline-offset: 2px;
        }
        
        .popup {
            transition: background-color 0.3s ease;
        }
        
        .popup-content {
            transition: transform 0.3s ease, opacity 0.3s ease;
        }
    `;
    document.head.appendChild(style);
    

    setupPopupAnimation(); 
    setupFormHandler();    
    setupButtonAnimations();
    setupScrollAnimations();
    setupLogoAnimation();
    setupFormAnimations();
    setupPageLoadAnimation();
    

    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
        

        const elements = document.querySelectorAll('.bio-item, .main-nav a, .page-selector a');
        elements.forEach(el => {
            el.addEventListener('touchstart', () => {
                el.classList.add('touch-active');
            });
            
            el.addEventListener('touchend', () => {
                setTimeout(() => {
                    el.classList.remove('touch-active');
                }, 300);
            });
        });
    }
});




export function breathe(element, duration = 2000) {
    return anime({
        targets: element,
        scale: [1, 1.05, 1],
        duration: duration,
        easing: 'easeInOutSine',
        loop: true,
        direction: 'alternate'
    });
}

export function shake(element) {
    return anime({
        targets: element,
        translateX: [0, -10, 10, -10, 10, 0],
        duration: 500,
        easing: 'easeInOutSine'
    });
}

export function fadeIn(element, delay = 0) {
    return anime({
        targets: element,
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 600,
        delay: delay,
        easing: 'easeOutCubic'
    });
}

export function fadeOut(element, delay = 0) {
    return anime({
        targets: element,
        opacity: [1, 0],
        translateY: [0, -20],
        duration: 400,
        delay: delay,
        easing: 'easeInQuad'
    });
}

export {
    setupButtonAnimations,
    setupScrollAnimations,
    setupPopupAnimation,
    setupLogoAnimation,
    setupFormAnimations,
    setupPageLoadAnimation,
    setupFormHandler
};