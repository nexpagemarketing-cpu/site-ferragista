document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // NAVBAR SCROLL EFFECT & MOBILE MENU
    // ==========================================================================
    const header = document.querySelector('.header');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Add scroll class to header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Toggle Mobile Menu
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('open')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) navMenu.classList.remove('open');
            const icon = menuToggle ? menuToggle.querySelector('i') : null;
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        });
    });

    // ==========================================================================
    // SCROLL SPY (Highlight active section link)
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 120; // Offset for sticky header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================================================
    // DYNAMIC OPEN/CLOSE STATUS INDICATOR
    // ==========================================================================
    const liveStatus = document.getElementById('live-status');

    function updateStoreStatus() {
        if (!liveStatus) return;

        // Get local time in Brazil/Senador Canedo (-03:00)
        // Since we want to ensure we're matching the local time zone of Goias:
        const now = new Date();
        const localTime = new Date(now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
        
        const day = localTime.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
        const hours = localTime.getHours();
        const minutes = localTime.getMinutes();
        const currentMinutes = hours * 60 + minutes;

        let isOpen = false;
        let scheduleText = '';

        const openTime = 7 * 60; // 07:00 in minutes (420)
        const closeTimeWeek = 18 * 60; // 18:00 in minutes (1080)
        const closeTimeSaturday = 13 * 60; // 13:00 in minutes (780)

        if (day >= 1 && day <= 5) {
            // Monday to Friday
            if (currentMinutes >= openTime && currentMinutes < closeTimeWeek) {
                isOpen = true;
                scheduleText = 'Aberto agora - Fecha às 18:00';
            } else {
                isOpen = false;
                scheduleText = 'Fechado no momento - Abre amanhã às 07:00';
            }
        } else if (day === 6) {
            // Saturday
            if (currentMinutes >= openTime && currentMinutes < closeTimeSaturday) {
                isOpen = true;
                scheduleText = 'Aberto agora - Fecha às 13:00';
            } else {
                isOpen = false;
                scheduleText = 'Fechado no momento - Abre segunda às 07:00';
            }
        } else {
            // Sunday
            isOpen = false;
            scheduleText = 'Fechado hoje - Abre segunda às 07:00';
        }

        // Update HTML Badge
        if (isOpen) {
            liveStatus.className = 'status-badge open';
            liveStatus.innerHTML = `<i class="fas fa-store"></i> ${scheduleText}`;
        } else {
            liveStatus.className = 'status-badge closed';
            liveStatus.innerHTML = `<i class="fas fa-store-slash"></i> ${scheduleText}`;
        }
    }

    updateStoreStatus();
    // Refresh status every 30 seconds
    setInterval(updateStoreStatus, 30000);

    // ==========================================================================
    // WHATSAPP BUDGET FORM HANDLER
    // ==========================================================================
    const budgetForm = document.getElementById('whatsapp-budget-form');
    
    if (budgetForm) {
        budgetForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value.trim();
            const category = document.getElementById('form-category').value;
            const message = document.getElementById('form-message').value.trim();
            
            // Format phone number: Country 55 (Brazil), DDD 62, number 91823428 (from user specification)
            const whatsappNumber = '556291823428';
            
            // Build text message
            const text = `Olá, Ferragista Nacional!\n\nMe chamo *${name}*.\nGostaria de solicitar uma cotação para *${category}*:\n\n*Lista de Itens:*\n${message}`;
            
            // Encode URI component
            const encodedText = encodeURIComponent(text);
            
            // Generate link
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodedText}`;
            
            // Open WhatsApp link in a new tab
            window.open(whatsappUrl, '_blank');
            
            // Reset form fields
            budgetForm.reset();
        });
    }

});
