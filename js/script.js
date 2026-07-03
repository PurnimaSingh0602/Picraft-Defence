// PICRAFT — interaction layer
// Handles: contact modal open/close, mailto submission, know-more spec panels

(function () {
  const modal = document.querySelector('[data-contact-modal]');
  const closeBtn = document.querySelector('[data-close-contact]');
  const openBtns = document.querySelectorAll('[data-open-contact]');
  const platformSelect = modal.querySelector('select[name="platform"]');
  const platformLine = modal.querySelector('[data-platform-line]');
  const form = modal.querySelector('[data-contact-form]');
  const successMsg = modal.querySelector('[data-form-success]');

  let lastFocused = null;

  function openModal(platform) {
    lastFocused = document.activeElement;
    if (platform) {
      platformSelect.value = platform;
      platformLine.textContent = `Enquiring about ${platform}. Tell us a bit more and we'll get back within one business day.`;
    } else {
      platformLine.textContent = "Tell us about your requirement and we'll get back within one business day.";
    }
    successMsg.hidden = true;
    form.hidden = false;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => modal.classList.add('is-open'));
    const firstInput = form.querySelector('input[name="name"]');
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    setTimeout(() => { modal.hidden = true; }, 200);
    if (lastFocused) lastFocused.focus();
  }

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.platform || null));
  });

  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name') || '';
    const org = data.get('org') || '';
    const email = data.get('email') || '';
    const phone = data.get('phone') || '';
    const platform = data.get('platform') || 'General enquiry';
    const message = data.get('message') || '';

    const subject = `Mission enquiry — ${platform}`;
    const bodyLines = [
      `Name: ${name}`,
      org ? `Organisation: ${org}` : null,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      `Platform of interest: ${platform}`,
      '',
      message
    ].filter(Boolean);

    const mailto = `mailto:hello@picraft.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailto;

    form.hidden = true;
    successMsg.hidden = false;
  });
})();
