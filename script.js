/**
 * Encuentros Cercanos APK - High-Converting Interactive Script
 * Language: Spanish (Mexico)
 * Target: Mexican Android Users looking to meet nearby people
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. DYNAMIC REGIONAL CITY DETECTOR & LIVE USERS TICKER
    // ==========================================================================
    const mexicanCities = [
        "Ciudad de México", "Guadalajara", "Monterrey", "Tijuana", 
        "Puebla", "Querétaro", "Mérida", "León", "Juárez", 
        "Zapopan", "San Luis Potosí", "Aguascalientes", "Hermosillo"
    ];

    const userCityElement = document.getElementById('user-location-city');
    const liveUsersElement = document.getElementById('live-online-users');

    // Try to detect popular Mexican region via timezone or default randomly
    function getEstimatedMexicanCity() {
        try {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
            if (tz.includes("Mexico_City")) return "CDMX";
            if (tz.includes("Monterrey")) return "Monterrey";
            if (tz.includes("Chihuahua")) return "Chihuahua";
            if (tz.includes("Hermosillo")) return "Hermosillo";
            if (tz.includes("Merida")) return "Mérida";
            if (tz.includes("Tijuana")) return "Tijuana";
        } catch (e) {
            // Fallback to random
        }
        // Randomly select one popular city for personalization
        const randomIndex = Math.floor(Math.random() * mexicanCities.length);
        return mexicanCities[randomIndex];
    }

    const detectedCity = getEstimatedMexicanCity();
    if (userCityElement) {
        userCityElement.textContent = detectedCity;
    }

    // Organic online users fluctuation (simulates live server population)
    let baseOnlineUsers = 13800 + Math.floor(Math.random() * 1500);
    if (liveUsersElement) {
        liveUsersElement.textContent = baseOnlineUsers.toLocaleString('es-MX');
        
        setInterval(() => {
            const fluctuation = Math.floor(Math.random() * 11) - 5; // -5 to +5
            baseOnlineUsers += fluctuation;
            liveUsersElement.textContent = baseOnlineUsers.toLocaleString('es-MX');
        }, 4000);
    }

    // Dynamic Matches counter increment
    const matchesCounter = document.getElementById('matches-counter');
    let baseMatches = 3850 + Math.floor(Math.random() * 120);
    if (matchesCounter) {
        matchesCounter.textContent = baseMatches.toLocaleString('es-MX');
        setInterval(() => {
            baseMatches += Math.floor(Math.random() * 2) + 1; // +1 or +2 Matches
            matchesCounter.textContent = baseMatches.toLocaleString('es-MX');
        }, 8000);
    }


    // ==========================================================================
    // 2. INTERACTIVE SWIPE CARDS SIMULATOR (Phone Preview Widget)
    // ==========================================================================
    const cardValeria = document.getElementById('card-valeria');
    const cardCamila = document.getElementById('card-camila');
    const btnDislike = document.querySelector('.swipe-trigger-dislike');
    const btnLike = document.querySelector('.swipe-trigger-like');

    let currentCardIndex = 1; // 1 = Valeria, 2 = Camila

    function swipeCard(direction) {
        if (currentCardIndex === 1) {
            if (cardValeria) {
                // Apply animation
                cardValeria.classList.add(direction === 'left' ? 'swipe-left-anim' : 'swipe-right-anim');
                
                // Slide next card (Camila) into view
                setTimeout(() => {
                    if (cardCamila) {
                        cardCamila.classList.remove('scale-95', 'translate-y-2', 'opacity-0');
                        cardCamila.classList.add('scale-100', 'translate-y-0', 'opacity-100', 'z-20');
                    }
                    cardValeria.classList.add('hidden');
                    currentCardIndex = 2;
                }, 200);

                // If swipe is 'like', trigger a direct custom notification engagement
                if (direction === 'right') {
                    setTimeout(() => {
                        triggerDirectSocialProofToast(
                            "¡Conexión Iniciada!",
                            "Valeria recibió tu Like. Descarga la APK para escribirle hoy mismo.",
                            "valeria"
                        );
                    }, 800);
                }
            }
        } else if (currentCardIndex === 2) {
            // If they swipe Camila, let's open the download modal directly (High conversion trigger!)
            if (cardCamila) {
                cardCamila.classList.add(direction === 'left' ? 'swipe-left-anim' : 'swipe-right-anim');
                setTimeout(() => {
                    openDownloadModal();
                    // Reset cards after modal opens
                    resetSwipeWidget();
                }, 300);
            }
        }
    }

    function resetSwipeWidget() {
        if (cardValeria && cardCamila) {
            cardValeria.classList.remove('swipe-left-anim', 'swipe-right-anim', 'hidden');
            cardCamila.classList.add('scale-95', 'translate-y-2', 'opacity-0', 'z-10');
            cardCamila.classList.remove('scale-100', 'translate-y-0', 'opacity-100', 'z-20');
            cardCamila.classList.remove('swipe-left-anim', 'swipe-right-anim');
            currentCardIndex = 1;
        }
    }

    if (btnDislike) {
        btnDislike.addEventListener('click', () => swipeCard('left'));
    }
    if (btnLike) {
        btnLike.addEventListener('click', () => swipeCard('right'));
    }

    // Phone Clock real-time sync
    const phoneClock = document.getElementById('phone-clock');
    if (phoneClock) {
        function updateClock() {
            const now = new Date();
            let hours = now.getHours();
            let minutes = now.getMinutes();
            hours = hours < 10 ? '0' + hours : hours;
            minutes = minutes < 10 ? '0' + minutes : minutes;
            phoneClock.textContent = `${hours}:${minutes}`;
        }
        updateClock();
        setInterval(updateClock, 30000); // Sync every 30 seconds
    }


    // ==========================================================================
    // 3. RECENT SOCIAL PROOF POPUPS (FOMO Engine)
    // ==========================================================================
    const toast = document.getElementById('social-proof-toast');
    const toastTitle = document.getElementById('toast-title');
    const toastBody = document.getElementById('toast-body');
    const toastAvatarContainer = document.getElementById('toast-avatar-container');

    const socialProofTemplates = [
        {
            title: "Mariana (22, CDMX)",
            body: "Acaba de subir una nueva foto íntima a su perfil cercano.",
            avatar: `<span class="text-xs font-bold text-pink-500">M</span>`
        },
        {
            title: "¡Match Cerca!",
            body: "Carlos (31) e Isabella (26) acaban de intercambiar números.",
            avatar: `<span class="text-xs font-bold text-cyan-400">CI</span>`
        },
        {
            title: "Diana (25, Guadalajara)",
            body: "Está en línea buscando salir hoy por la noche. 🍻",
            avatar: `<span class="text-xs font-bold text-[#ff3366]">D</span>`
        },
        {
            title: "Nuevo registro",
            body: "Rodrigo (29) se conectó a menos de 3 km de tu ubicación.",
            avatar: `<span class="text-xs font-bold text-purple-400">R</span>`
        },
        {
            title: "Mensaje Entrante",
            body: "Sofía: \"Oye, ¿estás desocupado? Vi tu perfil y me interesas...\"",
            avatar: `<span class="text-xs font-bold text-rose-400">S</span>`
        },
        {
            title: "¡Beto (33) descargó la APK!",
            body: "Comenzó a chatear gratis con solteras en Monterrey.",
            avatar: `<span class="text-xs font-bold text-green-400">B</span>`
        }
    ];

    function showRandomSocialProof() {
        if (!toast) return;

        const randomIndex = Math.floor(Math.random() * socialProofTemplates.length);
        const template = socialProofTemplates[randomIndex];

        toastTitle.textContent = template.title;
        toastBody.textContent = template.body;
        toastAvatarContainer.innerHTML = template.avatar;

        // Slide Toast in
        toast.style.transform = "translateX(0)";

        // Slide out after 6 seconds
        setTimeout(() => {
            toast.style.transform = "translateX(-150%)";
        }, 6000);
    }

    // Direct trigger for custom notification interactions
    function triggerDirectSocialProofToast(title, body, avatarType) {
        if (!toast) return;

        toastTitle.textContent = title;
        toastBody.textContent = body;
        
        if (avatarType === "valeria") {
            toastAvatarContainer.innerHTML = `<span class="text-xs font-bold text-pink-500">V</span>`;
        } else {
            toastAvatarContainer.innerHTML = `<span class="text-xs font-bold text-gray-400">✉</span>`;
        }

        toast.style.transform = "translateX(0)";

        setTimeout(() => {
            toast.style.transform = "translateX(-150%)";
        }, 5000);
    }

    // Loop social proofs every 14 seconds (starting after 3s)
    setTimeout(() => {
        showRandomSocialProof();
        setInterval(showRandomSocialProof, 15000);
    }, 3000);


    // ==========================================================================
    // 4. PERSISTENT URGENCY TIMER (Using LocalStorage to prevent reset tricks)
    // ==========================================================================
    const minutesDisplay = document.getElementById('countdown-minutes');
    const secondsDisplay = document.getElementById('countdown-seconds');
    const totalMinutesAllowed = 12; // 12 Minutes FOMO window

    function initCountdown() {
        let deadlineTime = localStorage.getItem('encuentros_apk_timer_deadline');

        if (!deadlineTime) {
            // Set new deadline from now
            const now = new Date();
            const futureDate = new Date(now.getTime() + totalMinutesAllowed * 60 * 1000);
            deadlineTime = futureDate.getTime().toString();
            localStorage.setItem('encuentros_apk_timer_deadline', deadlineTime);
        }

        function updateTimer() {
            const currentTime = new Date().getTime();
            let remainingMs = parseInt(deadlineTime) - currentTime;

            if (remainingMs <= 0) {
                // Timer expired. Reset to keep the premium urgency active on next visits
                const newNow = new Date();
                const newFutureDate = new Date(newNow.getTime() + totalMinutesAllowed * 60 * 1000);
                deadlineTime = newFutureDate.getTime().toString();
                localStorage.setItem('encuentros_apk_timer_deadline', deadlineTime);
                remainingMs = parseInt(deadlineTime) - newNow.getTime();
            }

            const totalSecondsLeft = Math.floor(remainingMs / 1000);
            const minutesLeft = Math.floor(totalSecondsLeft / 60);
            const secondsLeft = totalSecondsLeft % 60;

            if (minutesDisplay && secondsDisplay) {
                minutesDisplay.textContent = minutesLeft < 10 ? '0' + minutesLeft : minutesLeft;
                secondsDisplay.textContent = secondsLeft < 10 ? '0' + secondsLeft : secondsLeft;
            }
        }

        updateTimer();
        setInterval(updateTimer, 1000);
    }

    initCountdown();


    // ==========================================================================
    // 5. STICKY BOTTOM DOWNLOAD BAR FOR MOBILE DEVICES
    // ==========================================================================
    const stickyBottomBar = document.getElementById('sticky-bottom-bar');
    const heroSection = document.getElementById('hero-section');

    if (stickyBottomBar && heroSection) {
        window.addEventListener('scroll', () => {
            const heroHeight = heroSection.offsetHeight;
            const scrollPos = window.scrollY;

            // Trigger when user scrolls past 85% of the hero section
            if (scrollPos > (heroHeight * 0.85)) {
                stickyBottomBar.classList.add('sticky-bottom-show');
            } else {
                stickyBottomBar.classList.remove('sticky-bottom-show');
            }
        });
    }


    // ==========================================================================
    // 6. FAQ ACCORDION (Collapsible with smooth animation)
    // ==========================================================================
    const faqToggles = document.querySelectorAll('.faq-toggle');

    faqToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const parent = toggle.parentElement;
            const content = parent.querySelector('.faq-content');
            const isActive = parent.classList.contains('faq-active');

            // Close all other active FAQ tabs to avoid clutter
            document.querySelectorAll('.faq-active').forEach(activeItem => {
                if (activeItem !== parent) {
                    activeItem.classList.remove('faq-active');
                    const activeContent = activeItem.querySelector('.faq-content');
                    if (activeContent) activeContent.style.maxHeight = '0px';
                }
            });

            // Toggle selected
            if (isActive) {
                parent.classList.remove('faq-active');
                if (content) content.style.maxHeight = '0px';
            } else {
                parent.classList.add('faq-active');
                if (content) content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });


    // ==========================================================================
    // 7. HIGH-CONVERTING INTERACTIVE DOWNLOAD MODAL FUNNEL
    // ==========================================================================
    const downloadTriggers = document.querySelectorAll('.download-trigger');
    const downloadModal = document.getElementById('download-modal');
    const modalBox = document.getElementById('modal-box');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalPhaseLoading = document.getElementById('modal-phase-loading');
    const modalPhaseSuccess = document.getElementById('modal-phase-success');
    const modalLoadingBar = document.getElementById('modal-loading-bar');
    const modalLoadingPercentage = document.getElementById('modal-loading-percentage');
    const modalSuccessDismiss = document.getElementById('modal-success-dismiss');

    let isModalOpen = false;

    function openDownloadModal(e) {
        if (e) {
            e.preventDefault(); // Stop hash scrolling
        }

        if (isModalOpen) return;
        isModalOpen = true;

        // Reset modal phases
        if (modalPhaseLoading) modalPhaseLoading.classList.remove('hidden');
        if (modalPhaseSuccess) modalPhaseSuccess.classList.add('hidden');
        if (modalLoadingBar) modalLoadingBar.style.width = '0%';
        if (modalLoadingPercentage) modalLoadingPercentage.textContent = '0%';

        // Display modal with backdrop fade
        if (downloadModal) {
            downloadModal.classList.remove('opacity-0', 'pointer-events-none');
        }
        if (modalBox) {
            modalBox.classList.remove('scale-95');
            modalBox.classList.add('scale-100');
        }

        // Lock background scroll for premium focus
        document.body.classList.add('overflow-hidden');

        // Start Simulated Fast APK Compiler / Downloader progress
        simulateApkDownload();
    }

    function closeDownloadModal() {
        if (!isModalOpen) return;
        isModalOpen = false;

        if (downloadModal) {
            downloadModal.classList.add('opacity-0', 'pointer-events-none');
        }
        if (modalBox) {
            modalBox.classList.remove('scale-100');
            modalBox.classList.add('scale-95');
        }

        // Unlock scroll
        document.body.classList.remove('overflow-hidden');
    }

    function simulateApkDownload() {
        let progress = 0;
        const intervalTime = 30; // ms
        const totalDuration = 1800; // ~1.8 seconds compile & scanner simulation
        const step = 100 / (totalDuration / intervalTime);

        const timer = setInterval(() => {
            progress += step + (Math.random() * 3); // realistic jump steps
            if (progress >= 100) {
                progress = 100;
                clearInterval(timer);
                
                // Transition to Instruction bypass phase
                setTimeout(() => {
                    if (modalPhaseLoading) modalPhaseLoading.classList.add('hidden');
                    if (modalPhaseSuccess) modalPhaseSuccess.classList.remove('hidden');

                    // Trigger safe mock file download action
                    triggerSilentApkDownload();
                }, 300);
            }

            const currentPercent = Math.min(Math.floor(progress), 100);
            if (modalLoadingBar) modalLoadingBar.style.width = currentPercent + '%';
            if (modalLoadingPercentage) modalLoadingPercentage.textContent = currentPercent + '%';

        }, intervalTime);
    }

    function triggerSilentApkDownload() {
        // Creates a virtual download trigger for standard user action
        // In real-world, '#' will be replaced by the developer's raw APK link.
        console.log("Iniciando descarga segura de: encuentros_cercanos.apk");
        
        // Custom analytics hooks or event tracking can go here
    }

    // Attach click events to all CTA download buttons across the entire page
    downloadTriggers.forEach(trigger => {
        trigger.addEventListener('click', openDownloadModal);
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeDownloadModal);
    }
    if (modalSuccessDismiss) {
        modalSuccessDismiss.addEventListener('click', closeDownloadModal);
    }

    // Close on backdrop clicking
    if (downloadModal) {
        downloadModal.addEventListener('click', (e) => {
            if (e.target === downloadModal) {
                closeDownloadModal();
            }
        });
    }

});
