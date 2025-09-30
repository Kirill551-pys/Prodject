document.addEventListener('DOMContentLoaded', () => {

  document.querySelectorAll('.block1').forEach(block => {
    block.addEventListener('click', () => {
      const content = block.nextElementSibling;
      if (content && content.classList.contains('requirements-content')) {
        block.classList.toggle('active');
        content.classList.toggle('show');
      }
    });
  });

  const openModalBtn = document.getElementById('openModalBtn');
  const modal = document.getElementById('modal');
  const closeModal = document.getElementById('closeModal');
  const bookingForm = document.getElementById('bookingForm');

  if (openModalBtn && modal) {
    openModalBtn.addEventListener('click', () => {
      modal.style.display = 'block';
    });
  }

  if (closeModal) {
    closeModal.addEventListener('click', () => {
      modal.style.display = 'none';
    });
  }

  if (modal) {
    window.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('name');
      const phoneInput = document.getElementById('phone');
      const policyCheckbox = document.getElementById('policy');

      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const policyAccepted = policyCheckbox ? policyCheckbox.checked : false;

      if (!name || !phone || !policyAccepted) {
        alert('Пожалуйста, заполните все поля и примите политику конфиденциальности.');
        return;
      }

      alert('Спасибо! Мы скоро с вами свяжемся.');

      bookingForm.reset();
      modal.style.display = 'none';
    });
  }

});