/* =================================================== */
/* 🛠️ SARTAZ PORTFOLIO INTEGRATED MASTER SCRIPT SYSTEM */
/* =================================================== */

document.addEventListener("DOMContentLoaded", () => {
    
    // Core Layout Document Selection Nodes
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const mobileNavDrawer = document.getElementById("mobileNav");
    const mobileOverlayMask = document.getElementById("mobileNavOverlay");

    /* =================================================== */
    /* 1. 🌟 FULL CONFLICT-FREE SLIDER & OVERLAY LOCK SYSTEM */
    /* =================================================== */
    if (mobileMenuBtn && mobileNavDrawer && mobileOverlayMask) {
        
        // Open/Close Slider menu button trigger event click handler
        mobileMenuBtn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            mobileMenuBtn.classList.toggle("active");
            mobileNavDrawer.classList.toggle("active");
            mobileOverlayMask.classList.toggle("active"); // Opens the direct matte dark overlay sheet
            
            // 🌟 SCREEN SCROLL FREEZE: Page background scrolling freezes completely
            document.body.classList.toggle("mobile-nav-lock");
        });

        // 🌟 50% BLANK AREA OUTSIDE CLICK SHUTDOWN ENGINE
        // User jaise hi bache hue khali area ya kaali shade par click karega, menu automatic band ho jayega!
        mobileOverlayMask.addEventListener("click", () => {
            closeMobileMenuPanel();
        });

        // 🌟 CLOSE SIDEBAR INSTANTLY ON LINK REDIRECTION CLICK
        // Strict mapping paths ensure no lock stays back during transitions rules
        document.querySelectorAll(".mobile-nav-links-list a").forEach(link => {
            link.addEventListener("click", () => {
                closeMobileMenuPanel();
            });
        });

        // Global secondary logic function to clean up open menu states layers
        function closeMobileMenuPanel() {
            mobileMenuBtn.classList.remove("active");
            mobileNavDrawer.classList.remove("active");
            mobileOverlayMask.classList.remove("active");
            document.body.classList.remove("mobile-nav-lock"); // Re-enables full website page scrolling instantly
        }
    }

    /* =================================================== */
    /* 2. FIXED SMOOTH SCROLL ROUTER NAVIGATION            */
    /* =================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (targetId === "#") return;

            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    /* =================================================== */
    /* 3. DYNAMIC FLOATING NAVBAR SCROLL EFFECT CHASSIS     */
    /* =================================================== */
    const navbar = document.getElementById("navbar");
    if (navbar) {
        window.addEventListener("scroll", () => {
            navbar.classList.toggle("scrolled", window.scrollY > 50);
        });
    }

    /* =================================================== */
    /* 4. PERFORMANCE INTERSECTION VISIBILITY OBSERVER     */
    /* =================================================== */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px"
    });

    document.querySelectorAll(".fade-in").forEach(el => observer.observe(el));

    /* =================================================== */
    /* 5. EXPERIENCES ACCORDION TIMELINE CONTROLLER MODULE */
    /* =================================================== */
    function initTimeline() {
        const timelineItems = document.querySelectorAll(".timeline-item");
        const timelineProgress = document.querySelector(".timeline-progress");
        const timelineFilters = document.querySelectorAll(".timeline-filter");
        const timelineContainer = document.querySelector(".timeline-container");

        if (!timelineContainer) return;

        function updateProgress() {
            const rect = timelineContainer.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            if (rect.top < windowHeight && rect.bottom > 0) {
                const progress = Math.max(0, Math.min(1, (windowHeight - rect.top) / (rect.height + windowHeight)));
                if (timelineProgress) {
                    timelineProgress.style.height = `${progress * 100}%`;
                }
            }
        }

        function animateItems() {
            timelineItems.forEach((item, index) => {
                const rect = item.getBoundingClientRect();
                if (rect.top < window.innerHeight * 0.8 && !item.classList.contains("visible")) {
                    setTimeout(() => {
                        item.classList.add("visible");
                    }, index * 150);
                }
            });
        }

        /* ACTIVE CHRONO FILTERS TRACK TRIGGER ENGINE */
        timelineFilters.forEach(filter => {
            filter.addEventListener("click", function () {
                const value = this.getAttribute("data-filter");

                timelineFilters.forEach(btn => btn.classList.remove("active"));
                this.classList.add("active");

                timelineItems.forEach(item => {
                    const category = item.getAttribute("data-category");

                    if (value === "all" || category === value) {
                        item.style.display = "block";
                        setTimeout(() => {
                            item.style.opacity = "1";
                            item.style.transform = "translateY(0)";
                        }, 100);
                    } else {
                        item.style.opacity = "0";
                        item.style.transform = "translateY(30px)";
                        setTimeout(() => {
                            item.style.display = "none";
                        }, 250);
                    }
                });
            });
        });

        /* CENTRAL VECTOR NODES SCROLL SELECTION CORES LINKS */
        document.querySelectorAll(".timeline-node").forEach(node => {
            node.addEventListener("click", function () {
                document.querySelectorAll(".timeline-node").forEach(n => n.classList.remove("active"));
                this.classList.add("active");

                const item = this.closest(".timeline-item");
                item?.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            });
        });

        window.addEventListener("scroll", () => {
            updateProgress();
            animateItems();
        });

        updateProgress();
        animateItems();
    }

    // Launch chronological tracking initialization metrics safely
    initTimeline();

    /* =================================================== */
    /* 6. DESKTOP STICKY LEFT PANEL FALLBACK                */
    /* =================================================== */
    // const stickyLeftPanel = document.querySelector('.services-left-image');
    // if (stickyLeftPanel) {
    //     const stickyTop = 120;
    //     const stickyParent = stickyLeftPanel.parentElement;
    //     const placeholder = document.createElement('div');
    //     placeholder.style.width = '100%';
    //     placeholder.style.height = `${stickyLeftPanel.offsetHeight}px`;
    //     placeholder.style.visibility = 'hidden';
    //     placeholder.style.display = 'none';
    //     stickyParent.insertBefore(placeholder, stickyLeftPanel.nextSibling);

    //     let parentTop = 0;
    //     let parentHeight = 0;
    //     let initialTop = 0;
    //     let panelWidth = stickyLeftPanel.offsetWidth;

    //     const updateMetrics = () => {
    //         const parentRect = stickyParent.getBoundingClientRect();
    //         parentTop = parentRect.top + window.pageYOffset;
    //         parentHeight = stickyParent.offsetHeight;
    //         const rect = stickyLeftPanel.getBoundingClientRect();
    //         initialTop = rect.top + window.pageYOffset;
    //         panelWidth = rect.width;
    //         placeholder.style.height = `${stickyLeftPanel.offsetHeight}px`;
    //     };

    //     const handleSticky = () => {
    //         const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    //         const panelHeight = stickyLeftPanel.offsetHeight;
    //         const stopAt = parentTop + parentHeight - panelHeight - stickyTop;

    //         if (scrollY >= initialTop - stickyTop && scrollY <= stopAt) {
    //             stickyLeftPanel.style.position = 'fixed';
    //             stickyLeftPanel.style.top = `${stickyTop}px`;
    //             stickyLeftPanel.style.left = `${stickyParent.getBoundingClientRect().left}px`;
    //             stickyLeftPanel.style.width = `${panelWidth}px`;
    //             stickyLeftPanel.style.zIndex = '100';
    //             placeholder.style.display = 'block';
    //         } else if (scrollY > stopAt) {
    //             stickyLeftPanel.style.position = 'absolute';
    //             stickyLeftPanel.style.top = `${parentHeight - panelHeight}px`;
    //             stickyLeftPanel.style.left = '0';
    //             stickyLeftPanel.style.width = `${panelWidth}px`;
    //             stickyLeftPanel.style.zIndex = '100';
    //             placeholder.style.display = 'block';
    //         } else {
    //             stickyLeftPanel.style.position = '';
    //             stickyLeftPanel.style.top = '';
    //             stickyLeftPanel.style.left = '';
    //             stickyLeftPanel.style.width = '';
    //             stickyLeftPanel.style.zIndex = '';
    //             placeholder.style.display = 'none';
    //         }
    //     };

    //     const refreshSticky = () => {
    //         updateMetrics();
    //         handleSticky();
    //     };

    //     window.addEventListener('scroll', handleSticky);
    //     window.addEventListener('resize', refreshSticky);
    //     refreshSticky();
    // }


   // Is code ko kisi function ya event listener ke andar MAT daalna, direct bahar likhna
function updateClock() {
    const now = new Date();
    
    // Time format aur India (IST) timeZone set kiya
    let options = { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit', 
        hour12: true,
        timeZone: 'Asia/Kolkata' // Isse India ka accurate time chalega
    };
    let timeString = now.toLocaleTimeString('en-US', options);
    
    // Desktop aur Mobile dono elements ko select kiya
    const desktopClock = document.getElementById('liveClock');
    const mobileClock = document.getElementById('mobileLiveClock');
    
    // Agar page par element maujood hai toh time insert karein
    if (desktopClock) desktopClock.innerText = timeString;
    if (mobileClock) mobileClock.innerText = timeString;
}

// Har 1 second me clock refresh hoga
setInterval(updateClock, 1000);

// Page load hote hi clock chalane ke liye
updateClock();
// Yahan se `});` ko hata diya hai kyunki uski wajah se script crash ho rahi thi

});

// Preloader logic using Session Storage
document.addEventListener('DOMContentLoaded', function() {
    const preloader = document.getElementById('preloader');
    
    if (preloader) {
        // Check karein kya user pehle aa chuka hai
        if (sessionStorage.getItem('preloaderShown') === 'true') {
            preloader.style.display = 'none';
        } else {
            // Bulletproof Fast Timer: Bina internet speed ka wait kiye exact 2 second me zoom-out karega
            setTimeout(() => {
                preloader.classList.add('zoom-out-explode');
                sessionStorage.setItem('preloaderShown', 'true');
            }, 2000); // 2000ms matlab exact 2 second
        }
    }
});





 document.addEventListener("DOMContentLoaded", function () {
        const preloader = document.getElementById("bh-preloader");
        let progress = 0;

        // 1. शुरुआत में तुरंत 35%-40% तक बार को पहुंचाएं
        progress = 40;
        preloader.style.width = progress + "%";

        // 2. जब तक पेज लोड हो रहा है, थोड़ा-थोड़ा आगे सरकाएं
        let slowInterval = setInterval(() => {
            if (progress < 55) {
                progress += 2;
                preloader.style.width = progress + "%";
            }
        }, 150);

        // 3. जैसे ही पेज लोड पूरा हो (चाहे वह पलक झपकते ही क्यों न हो जाए)
        window.addEventListener("load", function () {
            clearInterval(slowInterval); // पुराने टाइमर को तुरंत रोकें
            
            // ज़बरदस्ती बार को फुल स्पीड में 100% (पूरी दाईं तरफ) भेजें
            preloader.style.width = "100%"; 

            // 100% तक पहुँचने के एनीमेशन (0.4s) को पूरा होने का समय दें, फिर गायब करें
            setTimeout(() => {
                preloader.style.opacity = "0";
                
                // पूरी तरह गायब होने के बाद डिस्प्ले बंद करें
                setTimeout(() => {
                    preloader.style.display = "none";
                }, 300);
            }, 450); // यह टाइमर पक्का करेगा कि बार 100% तक जाती हुई आँखों को दिखे
        });
    });



    
document.addEventListener("DOMContentLoaded",()=>{
    const banner=document.getElementById("topBanner");
    if(!banner)return;
    const STORAGE_KEY="devbysartaj_top_banner_last_shown";
    const ONE_WEEK=7*24*60*60*1000;
    const lastShown=localStorage.getItem(STORAGE_KEY);
    const now=Date.now();
    if(!lastShown||now-Number(lastShown)>=ONE_WEEK){
        setTimeout(()=>{
            banner.classList.add("show");
            localStorage.setItem(STORAGE_KEY,String(now));
        },500);
    }else{
        banner.classList.remove("show");
    }
});
function hideBanner(){
    const banner=document.getElementById("topBanner");
    if(!banner)return;
    banner.classList.remove("show");
}




document.addEventListener("DOMContentLoaded",()=>{
    const track=document.getElementById("supportFeedTrack");
    if(!track)return;
    const originalItems=Array.from(track.children);
    if(originalItems.length<2)return;
    const maxVisible=4;
    const gap=14;
    const duration=700;
    const delay=2400;
    let nextIndex=0;
    originalItems.forEach(item=>{
        item.style.position="absolute";
        item.style.left="0";
        item.style.right="0";
        item.style.top="0";
        item.style.width="100%";
        item.style.margin="0";
        item.style.transform="translateY(0) scale(1)";
        item.style.opacity="1";
        item.style.transition=`transform ${duration}ms cubic-bezier(.22,.61,.36,1),opacity ${duration}ms ease`;
    });
    function getHeight(item){
        return item.offsetHeight+gap;
    }
    function layout(){
        const cards=Array.from(track.children);
        cards.forEach((item,i)=>{
            item.style.transform=`translateY(${i*getHeight(item)}px) scale(1)`;
            item.style.opacity=i<maxVisible?"1":"0";
            item.style.zIndex=cards.length-i;
            item.style.pointerEvents=i===0?"auto":"none";
        });
    }
    function addNext(){
        const newCard=originalItems[nextIndex].cloneNode(true);
        nextIndex=(nextIndex+1)%originalItems.length;
        newCard.style.position="absolute";
        newCard.style.left="0";
        newCard.style.right="0";
        newCard.style.top="0";
        newCard.style.width="100%";
        newCard.style.margin="0";
        newCard.style.opacity="0";
        newCard.style.transform="translateY(0) scale(.78)";
        newCard.style.zIndex="999";
        newCard.style.pointerEvents="none";
        newCard.style.transition=`transform ${duration}ms cubic-bezier(.22,.61,.36,1),opacity ${duration}ms ease`;
        track.insertBefore(newCard,track.firstChild);
        const cards=Array.from(track.children);
        cards.forEach((item,i)=>{
            if(item===newCard)return;
            item.style.transition=`transform ${duration}ms cubic-bezier(.22,.61,.36,1),opacity ${duration}ms ease`;
            item.style.transform=`translateY(${i*getHeight(item)}px) scale(1)`;
            item.style.opacity=i<maxVisible?"1":"0";
            item.style.zIndex=cards.length-i;
        });
        requestAnimationFrame(()=>{
            requestAnimationFrame(()=>{
                newCard.style.opacity="1";
                newCard.style.transform="translateY(0) scale(1)";
                newCard.style.pointerEvents="auto";
            });
        });
        setTimeout(()=>{
            const cardsNow=Array.from(track.children);
            if(cardsNow.length>maxVisible){
                const oldest=cardsNow[cardsNow.length-1];
                oldest.style.opacity="0";
                oldest.style.transform=`translateY(${getHeight(oldest)*5}px) scale(1)`;
                setTimeout(()=>{
                    if(oldest.parentNode===track){
                        oldest.remove();
                    }
                },duration);
            }
        },duration);
    }
    layout();
    setInterval(addNext,delay);
    window.addEventListener("resize",layout);
});