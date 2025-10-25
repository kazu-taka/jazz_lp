// ========================
// グローバル変数
// ========================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scrollTop');

// ========================
// ナビゲーション: スクロール時の背景変更
// ========================
function handleNavbarScroll() {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ========================
// ナビゲーション: モバイルメニュートグル
// ========================
function toggleMobileMenu() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

// ========================
// ナビゲーション: スムーズスクロール & アクティブリンク
// ========================
function setupSmoothScroll() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // モバイルメニューを閉じる
            if (navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
            
            // スクロール先の要素を取得
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // ナビバーの高さを考慮してスクロール
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================
// ナビゲーション: アクティブリンクのハイライト
// ========================
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navHeight = navbar.offsetHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navHeight - 100;
        const sectionBottom = sectionTop + section.offsetHeight;
        const scrollPosition = window.scrollY;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            const currentId = section.getAttribute('id');
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ========================
// スクロールトップボタン
// ========================
function handleScrollTopButton() {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ========================
// フェードインアニメーション
// ========================
function setupFadeInAnimation() {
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

// ========================
// スケジュールタブ切り替え
// ========================
function setupScheduleTabs() {
    const scheduleTabs = document.querySelectorAll('.schedule-tab');
    const scheduleDays = document.querySelectorAll('.schedule-day');
    
    scheduleTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // すべてのタブとコンテンツから active クラスを削除
            scheduleTabs.forEach(t => t.classList.remove('active'));
            scheduleDays.forEach(d => d.classList.remove('active'));
            
            // クリックされたタブに active クラスを追加
            tab.classList.add('active');
            
            // 対応するコンテンツを表示
            const dayId = tab.getAttribute('data-day');
            const dayContent = document.getElementById(dayId);
            if (dayContent) {
                dayContent.classList.add('active');
            }
        });
    });
}

// ========================
// コンタクトフォーム送信処理
// ========================
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // フォームデータの取得
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // バリデーション（簡易版）
            if (!name || !email || !subject || !message) {
                alert('すべての項目を入力してください。');
                return;
            }
            
            // メールアドレスの形式チェック
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('有効なメールアドレスを入力してください。');
                return;
            }
            
            // 送信処理（実際にはバックエンドに送信）
            // ここではアラートで完了メッセージを表示
            alert(`お問い合わせありがとうございます。\n\n${name}様からのお問い合わせを受け付けました。\n担当者より2営業日以内にご連絡いたします。`);
            
            // フォームをリセット
            contactForm.reset();
        });
    }
}

// ========================
// パララックス効果（ヒーロー画像）
// ========================
function setupParallax() {
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const parallaxSpeed = 0.5;
            
            if (scrolled < window.innerHeight) {
                heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
            }
        });
    }
}

// ========================
// 画像の遅延読み込み（Lazy Loading）
// ========================
function setupLazyLoading() {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    // ブラウザがネイティブのLazy Loadingをサポートしていない場合
    if ('loading' in HTMLImageElement.prototype) {
        // ネイティブサポートあり：何もしない
        return;
    }
    
    // フォールバック: Intersection Observer を使用
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================
// スクロール時のパフォーマンス最適化
// ========================
let ticking = false;

function optimizedScroll() {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            handleNavbarScroll();
            highlightActiveSection();
            handleScrollTopButton();
            ticking = false;
        });
        ticking = true;
    }
}

// ========================
// チケットカードのホバーエフェクト強化
// ========================
function setupTicketCardEffects() {
    const ticketCards = document.querySelectorAll('.ticket-card');
    
    ticketCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // 他のカードの透明度を下げる
            ticketCards.forEach(otherCard => {
                if (otherCard !== card) {
                    otherCard.style.opacity = '0.7';
                }
            });
        });
        
        card.addEventListener('mouseleave', function() {
            // すべてのカードの透明度を戻す
            ticketCards.forEach(otherCard => {
                otherCard.style.opacity = '1';
            });
        });
    });
}

// ========================
// アーティストカードのホバーエフェクト
// ========================
function setupArtistCardEffects() {
    const artistCards = document.querySelectorAll('.artist-card');
    
    artistCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s ease';
        });
    });
}

// ========================
// ヒーローセクションのテキストアニメーション
// ========================
function animateHeroText() {
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const heroInfo = document.querySelector('.hero-info');
    const heroButtons = document.querySelector('.hero-buttons');
    
    if (heroTitle) {
        setTimeout(() => {
            heroTitle.style.opacity = '1';
            heroTitle.style.transform = 'translateY(0)';
        }, 300);
    }
    
    if (heroDescription) {
        setTimeout(() => {
            heroDescription.style.opacity = '1';
            heroDescription.style.transform = 'translateY(0)';
        }, 600);
    }
    
    if (heroInfo) {
        setTimeout(() => {
            heroInfo.style.opacity = '1';
            heroInfo.style.transform = 'translateY(0)';
        }, 900);
    }
    
    if (heroButtons) {
        setTimeout(() => {
            heroButtons.style.opacity = '1';
            heroButtons.style.transform = 'translateY(0)';
        }, 1200);
    }
}

// ========================
// 初期化関数
// ========================
function init() {
    // ナビゲーション
    setupSmoothScroll();
    navToggle.addEventListener('click', toggleMobileMenu);
    
    // スクロールイベント（最適化版）
    window.addEventListener('scroll', optimizedScroll);
    
    // スクロールトップボタン
    scrollTopBtn.addEventListener('click', scrollToTop);
    
    // アニメーション
    setupFadeInAnimation();
    setupParallax();
    
    // タブ切り替え
    setupScheduleTabs();
    
    // フォーム
    setupContactForm();
    
    // 画像の遅延読み込み
    setupLazyLoading();
    
    // カードエフェクト
    setupTicketCardEffects();
    setupArtistCardEffects();
    
    // ヒーローアニメーション
    animateHeroText();
    
    // 初期状態のチェック
    handleNavbarScroll();
    highlightActiveSection();
    handleScrollTopButton();
}

// ========================
// DOMContentLoaded: ページ読み込み完了時に実行
// ========================
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// ========================
// ページ読み込み完了時の追加処理
// ========================
window.addEventListener('load', () => {
    // ローディング完了後の処理があれば追加
    document.body.classList.add('loaded');
});

// ========================
// リサイズ時の処理
// ========================
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // モバイルメニューが開いている状態でリサイズした場合
        if (window.innerWidth > 767 && navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    }, 250);
});

// ========================
// スクロールの慣性を滑らかにする（オプション）
// ========================
function smoothScrollPolyfill() {
    // スムーススクロールをサポートしていないブラウザ向けのポリフィル
    if (!('scrollBehavior' in document.documentElement.style)) {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js';
        document.head.appendChild(script);
    }
}

smoothScrollPolyfill();

// ========================
// デバッグ用（開発時のみ使用）
// ========================
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('🎵 平泉ジャズ・フェスティバル LP');
    console.log('開発モードで実行中');
    console.log('Viewport:', window.innerWidth, 'x', window.innerHeight);
}

