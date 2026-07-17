document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================
       1. INTERACTIVE SWIPE TABS CONTROLLER
       ========================================================== */
    const tabTriggers = document.querySelectorAll('.tab-trigger');
    const tabViews = document.querySelectorAll('.tab-view');

    tabTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            const targetTabId = e.currentTarget.getAttribute('data-tab');

            // Deactivate all matching tab pane configurations
            tabViews.forEach(view => view.classList.remove('active'));
            tabTriggers.forEach(btn => btn.classList.remove('active'));

            // Force active focus states onto parameters
            document.getElementById(targetTabId).classList.add('active');
            e.currentTarget.classList.add('active');
        });
    });

    /* ==========================================================
    2. SMOOTH INTERPOLATED SCROLL INTERFACE
    ========================================================== */
 const navItems = document.querySelectorAll('.nav-item, .btn-secondary, .btn-primary');

 navItems.forEach(link => {
     link.addEventListener('click', (e) => {
         const targetHref = link.getAttribute('href');

         // Safety escape condition to allow standard mailto: links to pass through
         if (targetHref.startsWith('mailto:')) return;

         e.preventDefault();
         const targetSection = document.querySelector(targetHref);

         if (targetSection) {
             // Determine layout calculation offsets relative to sticky nav height (70px + 10px margin)
             const headerOffset = 80;
             const elementPosition = targetSection.getBoundingClientRect().top;
             const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

             window.scrollTo({
                 top: offsetPosition,
                 behavior: 'smooth'
             });
         }
     });
 });

 /* ==========================================================
 3. AUTONOMOUS SCROLL-SPY ENGINE
 ========================================================== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links .nav-item');

function scrollSpyEngine() {
  const currentScrollY = window.pageYOffset;

  sections.forEach(currentSection => {
      const sectionHeight = currentSection.offsetHeight;
      // Subtract trigger offsets to account for pre-scroll checking zones
      const sectionTop = currentSection.offsetTop - 120; 
      const sectionId = currentSection.getAttribute('id');

      if (currentScrollY > sectionTop && currentScrollY <= sectionTop + sectionHeight) {
          navLinks.forEach(link => {
              link.classList.remove('active');
              if (link.getAttribute('data-section') === sectionId) {
                  link.classList.add('active');
              }
          });
      }
  });
}

// Bind viewport adjustments smoothly without heavy processor lag loops
window.addEventListener('scroll', scrollSpyEngine);

/* ==========================================================
 4. INTERSECTION OBSERVER ANIMATION DRIVER
 ========================================================== */
const animationElements = document.querySelectorAll('.reveal-element');

const observerOptions = {
  root: null, // Defaults to your main browser viewport frame reference
  threshold: 0.15, // Elements activate when 15% clear inside boundary
  rootMargin: '0px 0px -40px 0px' // Bottom inset clipping point offsets
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
      if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Disconnect node once animations finalize to save device memory
          observer.unobserve(entry.target);
      }
  });
}, observerOptions);

animationElements.forEach(element => {
  revealObserver.observe(element);
});
});

/* ==========================================================
5. FINAL SECURE BACKGROUND TRANS-PIPELINE & POPUP MODAL
========================================================== */
const contactForm = document.getElementById('portfolio-form');
const successModal = document.getElementById('success-modal');
const closeModalBtn = document.getElementById('close-modal-btn');

if (contactForm && successModal) {
 contactForm.addEventListener('submit', (e) => {
     e.preventDefault(); // Securely blocks the browser from opening blank error pages

     // 1. Package data fields and explicitly format the payload parameters as a JSON object
     const formData = new FormData(contactForm);
     const objectData = {};
     formData.forEach((value, key) => objectData[key] = value);

     // 2. Instantly display your yellow-framed confirmation modal popup layout on screen
     successModal.classList.add('modal-active');
     contactForm.reset(); // Safely clear the form elements

     // 3. Silently ship structured JSON packets to FormSubmit behind the scenes
     fetch(contactForm.action, {
         method: 'POST',
         body: JSON.stringify(objectData), // Changes the raw text into safe system JSON strings
         headers: {
             'Content-Type': 'application/json',
             'Accept': 'application/json'
         }
     })
     .then(response => {
         console.log('Server payload synchronized smoothly.');
     })
     .catch(error => {
         console.log('Background stream fallback executed.');
     });
 });
}

if (closeModalBtn && successModal) {
 closeModalBtn.addEventListener('click', () => {
     successModal.classList.remove('modal-active');
 });
}
