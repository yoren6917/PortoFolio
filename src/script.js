// ===== PRELOAD =====
// === FIRST VISIT CHECK ===
const preloader = document.getElementById('preloader');
const progressCircle = document.getElementById('progress-circle');
const progressText = document.getElementById('progress-text');

const circumference = 283;
let progress = 0;

// fallback animation (ANTI MACET)
function animateProgress(to) {
  const step = () => {
    progress += 1;
    if (progress > to) return;

    const offset = circumference - (progress / 100) * circumference;
    progressCircle.style.strokeDashoffset = offset;
    progressText.textContent = `${progress}%`;

    requestAnimationFrame(step);
  };
  step();
}

// REAL load
window.addEventListener('load', () => {
  animateProgress(100);

  setTimeout(() => {
    preloader.classList.add('opacity-0');
    document.body.classList.remove('overflow-hidden');

    setTimeout(() => {
      preloader.remove();
    }, 700);
  }, 300);
});






// ===== NAVBAR STATE =====
let isScrolled = false;
let isMobileMenuOpen = false;

// DOM
const navbar = document.getElementById('navbar');
const logo = document.getElementById('logo');
const navLinks = document.querySelectorAll('.nav-link');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');
const hamburgerIcon = document.getElementById('hamburger-icon');
const closeIcon = document.getElementById('close-icon');
const logoText = document.getElementById('logo-text');


// ===== NAVBAR STYLE HANDLER =====
function applyNavbarActive() {
  navbar.classList.add(
    'bg-white/80',
    'dark:bg-gray-900/80',
    'backdrop-blur-lg',
    'shadow-lg'
  );

  logoText.classList.remove('text-white');
  logoText.classList.add('text-purple-600');

  navLinks.forEach(link => {
    link.classList.remove('text-white');
    link.classList.add('text-gray-700', 'dark:text-gray-300');
  });

  hamburgerBtn.classList.remove('text-white');
  hamburgerBtn.classList.add('text-gray-700', 'dark:text-gray-300');

  mobileNavLinks.forEach(link => {
    link.classList.remove('text-white', 'hover:bg-white/10');
    link.classList.add(
      'text-gray-700',
      'dark:text-gray-300',
      'hover:bg-purple-100',
      'dark:hover:bg-purple-900/30'
    );
  });
}

function removeNavbarActive() {
  navbar.classList.remove(
    'bg-white/80',
    'dark:bg-gray-900/80',
    'backdrop-blur-lg',
    'shadow-lg'
  );

  logoText.classList.remove('text-purple-600');
  logoText.classList.add('text-white');

  navLinks.forEach(link => {
    link.classList.remove('text-gray-700', 'dark:text-gray-300');
    link.classList.add('text-white');
  });

  hamburgerBtn.classList.remove('text-gray-700', 'dark:text-gray-300');
  hamburgerBtn.classList.add('text-white');

  mobileNavLinks.forEach(link => {
    link.classList.remove(
      'text-gray-700',
      'dark:text-gray-300',
      'hover:bg-purple-100',
      'dark:hover:bg-purple-900/30'
    );
    link.classList.add('text-white', 'hover:bg-white/10');
  });
}

// ===== MAIN LOGIC =====
function updateNavbar() {
  if (window.scrollY > 50 || isMobileMenuOpen) {
    if (!isScrolled) {
      applyNavbarActive();
      isScrolled = true;
    }
  } else {
    if (isScrolled) {
      removeNavbarActive();
      isScrolled = false;
    }
  }
}

// ===== HAMBURGER TOGGLE =====
hamburgerBtn.addEventListener('click', () => {
  isMobileMenuOpen = !isMobileMenuOpen;

  if (isMobileMenuOpen) {
    mobileMenu.classList.remove('max-h-0', 'opacity-0');
    mobileMenu.classList.add('max-h-64', 'opacity-100');

    hamburgerIcon.classList.add('hidden');
    closeIcon.classList.remove('hidden');
  } else {
    mobileMenu.classList.add('max-h-0', 'opacity-0');
    mobileMenu.classList.remove('max-h-64', 'opacity-100');

    hamburgerIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  }

  updateNavbar();
});

// ===== SCROLL LISTENER =====
window.addEventListener('scroll', updateNavbar);

// ===== INIT STATE =====
updateNavbar();

// window.addEventListener("scroll", () => {
//     if (window.scrollY === 0 && isMobileMenuOpen) {
//         navbar.classList.add('bg-white/80', 'dark:bg-gray-900/80', 'backdrop-blur-lg', 'shadow-lg');
//     }
// })



window.addEventListener('scroll', updateNavbar);

const typingText = document.getElementById("typingText");
  if (typingText) {
    const words = [
      "Mahasiswa Sistem Informasi",
      "Web Developer",
      "Backend Developer",
      "Konsultan IT",
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typeEffect = () => {
      const word = words[wordIndex];
      typingText.textContent = word.substring(0, charIndex);

      if (!deleting) {
        if (charIndex < word.length) {
          charIndex++;
        } else {
          deleting = true;
        }
      } else {
        if (charIndex > 0) {
          charIndex--;
        } else {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }

      setTimeout(typeEffect, deleting ? 70 : 60);
    };

    typeEffect();
  }

  

// Close mobile menu when clicking on a link
document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
        isMobileMenuOpen = false;
        mobileMenu.classList.add('max-h-0', 'opacity-0');
        mobileMenu.classList.remove('max-h-64', 'opacity-100');
        hamburgerIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    });
});


// Smooth scroll for navigation
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});

// Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');

function updateBackToTopBtn() {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.remove('hidden');
        backToTopBtn.classList.add('flex');
    } else {
        backToTopBtn.classList.add('hidden');
        backToTopBtn.classList.remove('flex');
    }
}

window.addEventListener('scroll', updateBackToTopBtn);

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Dark Mode Toggle
const darkModeToggle = document.getElementById('dark-mode-toggle');
const html = document.documentElement;

// Check for saved theme preference or default to system preference
function initDarkMode() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        html.classList.add('dark');
    }
}

darkModeToggle.addEventListener('click', () => {
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    } else {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
});


// Set current year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  updateNavbar();
  updateBackToTopBtn();
});

// konveti
const loveBtn = document.getElementById("pisiKonpeti");

if (loveBtn) {
  loveBtn.addEventListener("click", () => {
    const rect = loveBtn.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    
    for (let i = 0; i < 10; i++) createConfetti(x, y);
    
    loveBtn.classList.add("scale-125");
    setTimeout(() => loveBtn.classList.remove("scale-125"), 150);
  });
}

function createConfetti(x, y) {
  const confetti = document.createElement("span");
  const icons = ["🇦🇺", "🇫🇷", "🇸🇪", "🇺🇸", "🇵🇸"];
  confetti.textContent = icons[Math.floor(Math.random() * icons.length)];
  confetti.style.position = "fixed";
  confetti.style.left = `${x}px`;
  confetti.style.top = `${y}px`;
  confetti.style.pointerEvents = "none";
  confetti.style.zIndex = "9999";
  
  const angle = Math.random() * Math.PI * 2;
  const distance = Math.random() * 80 + 40;
  
  confetti.animate(
    [
      { transform: "translate(0,0)", opacity: 1 },
      {
        transform: `translate(${Math.cos(angle) * distance}px, ${
          Math.sin(angle) * distance
        }px)`,
        opacity: 0,
      },
    ],
    { duration: 900, easing: "ease-out" }
  );
  
  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 900);
}



// ===== TOAST SYSTEM (GLOBAL) =====
function showToast(title, message) {
    const toast = document.getElementById("toast");
    const toastTitle = document.getElementById("toast-title");
    const toastMessage = document.getElementById("toast-message");

    toastTitle.textContent = title;
    toastMessage.textContent = message;

    toast.classList.remove("hidden");

    clearTimeout(toast.timeout);
    toast.timeout = setTimeout(() => {
        toast.classList.add("hidden");
    }, 5000);
}



function buildGreeting(fullName) {
    if (!fullName) return "Hai";

    const words = fullName.trim().split(/\s+/);
    const lastName = words[words.length - 1];

    if (words.length >= 2) {
        return `Hai Tuan ${lastName}`;
    }

    return `Hai ${lastName}`;
}



// ===== EMAIL SYSTEM =====
document.addEventListener("DOMContentLoaded", function () {

    emailjs.init("Rm2IXsp5TbarFWFsY");

    const contactForm = document.getElementById("contact-form");

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = contactForm.querySelector('[name="name"]').value;
        const email = contactForm.querySelector('[name="email"]').value;
        const subject = contactForm.querySelector('[name="subject"]').value;
        const message = contactForm.querySelector('[name="message"]').value;
        const time = new Date().toLocaleString("id-ID");
        const greeting_text = buildGreeting(name);

        showToast("Mengirim...", "Pesan sedang dikirim...");

        emailjs.send("service_sauw4q2", "template_p4842mg", {
            name,
            email,
            subject,
            message,
            time,
            greeting_text
        })
        .then(() => {
            showToast("Berhasil", "Pesan terkirim!");
            contactForm.reset();
        })
        .catch((err) => {
            console.error(err);
            showToast("Gagal", "Email gagal dikirim.");
        });
    });

});


const audio = document.getElementById("audioPlayer");
const btn = document.getElementById("audioBtn");
const playIcon = document.getElementById("playIcon");
const pauseIcon = document.getElementById("pauseIcon");

btn.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    playIcon.classList.add("hidden");
    pauseIcon.classList.remove("hidden");
  } else {
    audio.pause();
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden");
  }
});

// Reset icon when music ends
audio.addEventListener("ended", () => {
  playIcon.classList.remove("hidden");
  pauseIcon.classList.add("hidden");
});

// ===== LUCIDE ====
// import { createIcons, send } from 'lucide';

// createIcons({
//   icons: {
//     send
//   }
// });