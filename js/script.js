// External JavaScript File - script.js

// Initialize AOS Animation
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Counter Animation for Stats
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.innerText);
        let count = 0;
        const increment = target / speed;
        
        const updateCount = () => {
            if (count < target) {
                count = Math.ceil(count + increment);
                counter.innerText = count;
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    };
    
    // Trigger counters when in viewport
    const observerOptions = {
        threshold: 0.5,
        rootMargin: "0px"
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                animateCounter(counter);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
    
    // Search Functionality
    // Add search bar to navigation
    const navbarNav = document.querySelector('.navbar-nav');
    if (navbarNav && !document.querySelector('.nav-search-wrapper')) {
        const searchLi = document.createElement('li');
        searchLi.className = 'nav-item nav-search-wrapper';
        searchLi.style.marginLeft = '15px';
        searchLi.innerHTML = `
            <div class="search-group" style="position: relative;">
                <input type="text" id="siteSearchInput" placeholder="🔍 সার্চ করুন..." style="padding: 8px 15px; border-radius: 50px; border: 1px solid #7c3aed; background: rgba(255,255,255,0.1); color: white;">
            </div>
        `;
        navbarNav.appendChild(searchLi);
        
        const searchInput = document.getElementById('siteSearchInput');
        
        function performSearch() {
            const query = searchInput.value.trim().toLowerCase();
            if (query === '') {
                alert('দয়া করে সার্চ টার্ম দিন');
                return;
            }
            
            const pages = {
                'index.html': ['হোম', 'home', 'rakib', 'হাসান', 'consultant', 'আইটি', 'কনসালটেন্ট'],
                'about.html': ['সম্পর্কে', 'about', 'শিক্ষা', 'education', 'অভিজ্ঞতা', 'experience', 'পেশা', 'career'],
                'portfolio.html': ['পোর্টফোলিও', 'portfolio', 'প্রকল্প', 'project', 'ওয়ার্ক', 'work', 'ডেভেলপমেন্ট'],
                'services.html': ['সেবা', 'service', 'ক্লাউড', 'cloud', 'সিকিউরিটি', 'security', 'ডেভেলপমেন্ট'],
                'contact.html': ['যোগাযোগ', 'contact', 'ফোন', 'phone', 'ইমেইল', 'email', 'ঠিকানা']
            };
            
            let results = [];
            for (const [page, keywords] of Object.entries(pages)) {
                if (keywords.some(kw => kw.includes(query)) || query.includes('rakib') || query.includes('হাসান')) {
                    results.push(page);
                }
            }
            
            if (results.length > 0) {
                let msg = `🔍 "${query}" এর জন্য ${results.length}টি রেজাল্ট পাওয়া গেছে:\n\n`;
                results.forEach(r => {
                    let name = r.replace('.html', '');
                    let bangla = name === 'index' ? 'হোম' : name === 'about' ? 'সম্পর্কে' : name === 'portfolio' ? 'পোর্টফোলিও' : name === 'services' ? 'সেবাসমূহ' : 'যোগাযোগ';
                    msg += `• ${bangla}\n`;
                });
                msg += '\nOK চাপলে প্রথম পেইজে যাবে।';
                if (confirm(msg)) {
                    window.location.href = results[0];
                }
            } else {
                alert(`"${query}" এর জন্য কোন রেজাল্ট পাওয়া যায়নি। "consultant", "project", "সেবা", "যোগাযোগ" সার্চ করুন।`);
            }
        }
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // Contact Form Validation & Popup
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const name = document.getElementById('name')?.value.trim() || '';
            const email = document.getElementById('email')?.value.trim() || '';
            const phone = document.getElementById('phone')?.value.trim() || '';
            const message = document.getElementById('message')?.value.trim() || '';
            const service = document.getElementById('service')?.value || '';
            
            if (!name || !email || !phone || !message) {
                alert('❌ অনুগ্রহ করে সব ফিল্ড পূরণ করুন!');
                return;
            }
            
            if (!email.includes('@')) {
                alert('❌ সঠিক ইমেইল ঠিকানা দিন!');
                return;
            }
            
            if (phone.length < 10) {
                alert('❌ সঠিক ফোন নম্বর দিন (১১ সংখ্যা)');
                return;
            }
            
            const confirmMsg = `📋 ফর্ম তথ্য:\n\nনাম: ${name}\nইমেইল: ${email}\nফোন: ${phone}\nসেবা: ${service || 'নির্ধারিত নয়'}\nবার্তা: ${message.substring(0, 80)}${message.length > 80 ? '...' : ''}\n\nআপনার তথ্য পাঠাতে চান?`;
            
            if (confirm(confirmMsg)) {
                alert(`✅ ধন্যবাদ ${name}!\n\nআপনার বার্তা সফলভাবে পাঠানো হয়েছে। আমি ২৪ ঘন্টার মধ্যে যোগাযোগ করবো।\n\n🚀 Rakib Hasan`);
                contactForm.reset();
            } else {
                alert('✖️ বার্তা পাঠানো বাতিল করা হয়েছে।');
            }
        });
    }
    
    // Sticky Navbar Background Change on Scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.98)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Tooltip / Additional Interactive Feature - Image Slider alternative
    // Adding hover effect with smooth transition
    const allCards = document.querySelectorAll('.service-card-new, .portfolio-item, .testimonial-card');
    allCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
    console.log('✅ Website Loaded Successfully - Portfolio with Search, Animation & Form Validation');
});

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== "#" && href !== "" && href !== "javascript:void(0)") {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});