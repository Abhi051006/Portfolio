document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Theme Toggle (Light / Dark Mode)
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check saved theme or fallback to system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
        document.documentElement.setAttribute('data-theme', 'light');
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeIcon.className = 'fa-solid fa-moon';
    }
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'light') {
            document.documentElement.setAttribute('data-theme', 'dark');
            themeIcon.className = 'fa-solid fa-moon';
            localStorage.setItem('portfolio-theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            themeIcon.className = 'fa-solid fa-sun';
            localStorage.setItem('portfolio-theme', 'light');
        }
    });

    // ==========================================
    // 2. Responsive Mobile Navbar Toggle
    // ==========================================
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const isOpen = navMenu.classList.contains('active');
            navToggle.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        });
        
        // Close menu when clicking a nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.querySelector('i').className = 'fa-solid fa-bars';
            });
        });
    }

    // ==========================================
    // 3. Scroll Active Link & Back to Top Toggle
    // ==========================================
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopBtn = document.getElementById('back-to-top');

    function handleScroll() {
        const scrollPosition = window.scrollY + 100;
        
        // Toggle Active Navbar Links
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });

        // Toggle Back To Top Button
        if (window.scrollY > 400) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    }

    window.addEventListener('scroll', handleScroll);
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==========================================
    // 4. Hero Dynamic Typing Effect
    // ==========================================
    const typingTextSpan = document.getElementById('typing-text');
    const roles = [
        "AI & Data Science Student",
        "Full Stack Developer",
        "Cybersecurity Enthusiast",
        "Organizing Committee Head"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingTextSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Backspacing speed
        } else {
            typingTextSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before starting next word
        }

        setTimeout(type, typingSpeed);
    }
    
    if (typingTextSpan) {
        type();
    }

    // ==========================================
    // 5. Canvas Particle Network (AI/Data Background)
    // ==========================================
    const canvas = document.getElementById('hero-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        let mouse = { x: null, y: null, radius: 100 };
        
        window.addEventListener('mousemove', (event) => {
            mouse.x = event.x;
            mouse.y = event.y + window.scrollY; // adjust for scroll
        });
        
        window.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Resize Canvas
        function resizeCanvas() {
            canvas.width = canvas.parentElement.offsetWidth;
            canvas.height = canvas.parentElement.offsetHeight;
            initParticles();
        }
        
        class Particle {
            constructor(x, y, dx, dy, size) {
                this.x = x;
                this.y = y;
                this.dx = dx;
                this.dy = dy;
                this.size = size;
            }
            
            draw() {
                // Dynamically fetch accent color from theme variable
                const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim();
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                ctx.fillStyle = primaryColor;
                ctx.fill();
            }
            
            update() {
                // Bounce check
                if (this.x > canvas.width || this.x < 0) {
                    this.dx = -this.dx;
                }
                if (this.y > canvas.height || this.y < 0) {
                    this.dy = -this.dy;
                }
                
                this.x += this.dx;
                this.y += this.dy;
                this.draw();
            }
        }
        
        function initParticles() {
            particles = [];
            const numberOfParticles = Math.floor((canvas.width * canvas.height) / 14000);
            for (let i = 0; i < numberOfParticles; i++) {
                const size = Math.random() * 2 + 1;
                const x = Math.random() * (canvas.width - size * 2) + size;
                const y = Math.random() * (canvas.height - size * 2) + size;
                const dx = (Math.random() - 0.5) * 0.8;
                const dy = (Math.random() - 0.5) * 0.8;
                particles.push(new Particle(x, y, dx, dy, size));
            }
        }
        
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => p.update());
            connectParticles();
            requestAnimationFrame(animateParticles);
        }

        function connectParticles() {
            const maxDistance = 120;
            const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-rgb').trim() || "0, 242, 254";
            
            for (let a = 0; a < particles.length; a++) {
                for (let b = a; b < particles.length; b++) {
                    const distance = Math.hypot(particles[a].x - particles[b].x, particles[a].y - particles[b].y);
                    if (distance < maxDistance) {
                        const alpha = (1 - (distance / maxDistance)) * 0.15;
                        ctx.strokeStyle = `rgba(${primaryColor}, ${alpha})`;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particles[a].x, particles[a].y);
                        ctx.lineTo(particles[b].x, particles[b].y);
                        ctx.stroke();
                    }
                }
            }
        }
        
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        animateParticles();
    }

    // ==========================================
    // 6. Interactive Retro CLI Terminal
    // ==========================================
    const terminalOutput = document.getElementById('terminal-output');
    const terminalInput = document.getElementById('terminal-input');
    
    const bannerAscii = `
 _____             _     _         
|  __ \\           | |   (_)        
| |__) |   _  ___ | |__  _ _ __    
|  _  / | | |/ __|| '_ \\| | '_ \\   
| | \\ \\ |_| |\\__ \\| | | | | | | |  
|_|  \\_\\__,_||___/|_| |_|_|_| |_|  
                                   
    `;

    const terminalWelcome = `
==================================================
Welcome to Abhishek's Interactive Resume CLI Console
OS: StudentOS V2.6 | Status: Online
Type [[bg--accent]]'help'[[bg--accent]] to see the list of available commands.
==================================================
`;

    // Initialize Terminal content
    if (terminalOutput) {
        printTerminalLine(bannerAscii, 'ascii');
        printTerminalLine(terminalWelcome, 'info');
    }

    if (terminalInput) {
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const cmd = terminalInput.value.trim().toLowerCase();
                terminalInput.value = '';
                
                // Echo current command
                printTerminalLine(`guest@abhishek-cli:~$ ${cmd}`, 'user-echo');
                
                if (cmd !== '') {
                    parseCommand(cmd);
                }
                
                // Auto-scroll terminal
                const terminalBody = document.getElementById('terminal-body');
                terminalBody.scrollTop = terminalBody.scrollHeight;
            }
        });
    }

    function printTerminalLine(text, type = '') {
        const line = document.createElement('div');
        line.className = `terminal-line ${type}`;
        
        // Inline highlights parser e.g. [[bg--accent]]
        if (text.includes('[[')) {
            let parsedText = text;
            parsedText = parsedText.replace(/\[\[bg--accent\]\](.*?)\[\[bg--accent\]\]/g, '<span style="color:#00f2fe;font-weight:bold;">$1</span>');
            line.innerHTML = parsedText;
        } else {
            line.textContent = text;
            if (type === 'ascii') {
                line.style.whiteSpace = 'pre';
            }
        }
        terminalOutput.appendChild(line);
    }

    function parseCommand(cmd) {
        const parts = cmd.split(' ');
        const mainCmd = parts[0];

        switch(mainCmd) {
            case 'help':
                printTerminalLine("Available Commands:", 'info');
                printTerminalLine("  help     - Show list of console inputs", 'success');
                printTerminalLine("  about    - Brief profile biography summary", 'success');
                printTerminalLine("  skills   - List all programming and backend toolsets", 'success');
                printTerminalLine("  projects - Quick details on Global Trade Nexus & Scanner", 'success');
                printTerminalLine("  contact  - Display mobile, email, and social anchors", 'success');
                printTerminalLine("  whoami   - Display current guest user session logs", 'success');
                printTerminalLine("  banner   - Re-display ASCII welcome banner logo", 'success');
                printTerminalLine("  clear    - Flush terminal console display outputs", 'success');
                break;
            case 'about':
                printTerminalLine("Profile Summary:", 'info');
                printTerminalLine("  Dirisinapu Rushin Abhishek is a B.Tech Computer Science student specializing in AI & Data Science at Vishnu Institute of Technology. Experienced in developing backend architectures with Python/FastAPI, machine learning datasets, and APK static security checkers.");
                break;
            case 'skills':
                printTerminalLine("Programming Languages: Python, SQL, HTML, CSS, JavaScript", 'info');
                printTerminalLine("Backend Frameworks: FastAPI, REST APIs, Web Security APIs", 'info');
                printTerminalLine("Tools & Analytics: Git, GitHub, VS Code, ML Fundamentals, Data Analytics", 'info');
                break;
            case 'projects':
                printTerminalLine("Technical Projects Portfolio:", 'info');
                printTerminalLine("1. Global Trade Nexus (HTML, CSS, JS, FastAPI)", 'warning');
                printTerminalLine("   - Developed a full-stack affiliate commerce platform with a scalable FastAPI backend.");
                printTerminalLine("2. APK Vulnerability Scanner (Python, FastAPI)", 'warning');
                printTerminalLine("   - A web-based security analytics application engineered for static analysis & vulnerability scanning.");
                break;
            case 'contact':
                printTerminalLine("Connection Endpoints:", 'info');
                printTerminalLine("  Email:  rushinabhishek@gmail.com");
                printTerminalLine("  Phone:  +91 7794814558");
                printTerminalLine("  GitHub: https://github.com (Use browser anchors below)");
                printTerminalLine("  LinkedIn: https://linkedin.com");
                break;
            case 'whoami':
                const dateString = new Date().toISOString().split('T')[0];
                const timeString = new Date().toTimeString().split(' ')[0];
                printTerminalLine(`  Guest User Logged in via Node Client`);
                printTerminalLine(`  Current System Time: ${dateString} ${timeString}`);
                printTerminalLine(`  Vulnerability scan: Safe`);
                break;
            case 'banner':
                printTerminalLine(bannerAscii, 'ascii');
                break;
            case 'clear':
                terminalOutput.innerHTML = '';
                break;
            default:
                printTerminalLine(`Command not found: '${mainCmd}'. Type 'help' for guidance.`, 'error');
        }
    }

    // ==========================================
    // 7. Contact Form Simulation Handlers
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formAlert = document.getElementById('form-alert');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect Form Inputs
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHTML = submitBtn.innerHTML;
            
            // Simulating API loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
            
            setTimeout(() => {
                // Mock successfully sent alert
                formAlert.className = 'form-alert success';
                formAlert.innerHTML = `<i class="fa-solid fa-circle-check"></i> Thank you, <strong>${name}</strong>! Your message about "${subject}" has been successfully forwarded to Abhishek.`;
                
                // Clear inputs
                contactForm.reset();
                
                // Re-enable button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHTML;
                
                // Hide alert after 8 seconds
                setTimeout(() => {
                    formAlert.style.display = 'none';
                }, 8000);
            }, 1800);
        });
    }
});

// ==========================================
// 8. Global Modals Trigger Logic
// ==========================================
window.openProjectModal = function(id) {
    const modal = document.getElementById(`modal-${id}`);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Disable page scrolling
    }
};

window.closeProjectModal = function(id) {
    const modal = document.getElementById(`modal-${id}`);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Re-enable page scrolling
    }
};

// Close modals when clicking outside or pressing Escape key
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
        document.body.style.overflow = '';
    }
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});
