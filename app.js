document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll effect
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Countdown Timer
  const timerMinutes = document.getElementById('timer-m');
  const timerSeconds = document.getElementById('timer-s');

  function startCountdown(durationInSeconds) {
    let timer = durationInSeconds;
    setInterval(() => {
      let minutes = parseInt(timer / 60, 10);
      let seconds = parseInt(timer % 60, 10);

      minutes = minutes < 10 ? "0" + minutes : minutes;
      seconds = seconds < 10 ? "0" + seconds : seconds;

      if (timerMinutes && timerSeconds) {
        timerMinutes.textContent = minutes;
        timerSeconds.textContent = seconds;
      }

      if (--timer < 0) {
        timer = durationInSeconds; // Reset to loop the urgency
      }
    }, 1000);
  }
  
  // Start a rolling 15 minute timer (900 seconds)
  startCountdown(900);

  // 3. FAQ Accordion Logic
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = null;
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // 4. Exit Intent Popup Logic
  const exitModal = document.getElementById('exit-modal');
  const closeModalBtn = document.getElementById('close-exit-modal');
  const exitForm = document.getElementById('exit-intent-form');
  let popupShown = false;

  // Trigger modal when cursor leaves top of viewport
  document.addEventListener('mouseleave', (e) => {
    if (e.clientY < 20 && !popupShown && !sessionStorage.getItem('chocoholic_exit_dismissed')) {
      showExitModal();
    }
  });

  function showExitModal() {
    exitModal.classList.add('show');
    popupShown = true;
  }

  function hideExitModal() {
    exitModal.classList.remove('show');
    sessionStorage.setItem('chocoholic_exit_dismissed', 'true');
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', hideExitModal);
  }

  // Close modal when clicking outside content box
  if (exitModal) {
    exitModal.addEventListener('click', (e) => {
      if (e.target === exitModal) {
        hideExitModal();
      }
    });
  }

  // 5. Form Submission Simulations
  const leadForm = document.getElementById('lead-form');
  if (leadForm) {
    leadForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = leadForm.querySelector('.form-submit-btn');
      const originalText = submitBtn.textContent;
      
      submitBtn.textContent = 'Processing Order...';
      submitBtn.disabled = true;

      // Simulate API call
      setTimeout(() => {
        leadForm.innerHTML = `
          <div style="text-align: center; padding: 2rem 0; color: #FFFBF7;">
            <div style="font-size: 3rem; color: #D4AF37; margin-bottom: 1rem;">✓</div>
            <h3 style="font-family: 'Playfair Display', serif; font-size: 1.5rem; margin-bottom: 0.5rem;">Cravings En Route!</h3>
            <p style="font-size: 0.95rem; color: #A39691;">We have received your order details. A Chocoholic representative will call you at the provided number within 5 minutes to confirm your delivery address!</p>
          </div>
        `;
      }, 1500);
    });
  }

  if (exitForm) {
    exitForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = exitForm.querySelector('.form-submit-btn');
      
      submitBtn.textContent = 'Applying Discount...';
      submitBtn.disabled = true;

      setTimeout(() => {
        exitForm.innerHTML = `
          <div style="text-align: center; padding: 1rem 0; color: #FFFBF7;">
            <div style="font-size: 2.5rem; color: #D4AF37; margin-bottom: 0.5rem;">🎁 Code: FRESH50</div>
            <p style="font-size: 0.95rem; color: #A39691;">Your 50% discount has been applied! We also sent the confirmation SMS. Order now to activate!</p>
          </div>
        `;
        setTimeout(hideExitModal, 3000);
      }, 1500);
    });
  }
});
