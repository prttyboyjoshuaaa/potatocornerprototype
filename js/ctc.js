function ctcHandleFormSubmit(event) {
  event.preventDefault();

  const formData = {
    name: document.getElementById('ctcFieldName').value,
    email: document.getElementById('ctcFieldEmail').value,
    inquiryType: document.getElementById('ctcFieldInquiry').value,
    message: document.getElementById('ctcFieldMessage').value
  };

  const successAlert = document.getElementById('ctcAlertSuccess');
  successAlert.classList.remove('ctc-hidden');

  document.getElementById('ctcFormContact').reset();

  setTimeout(() => {
    successAlert.classList.add('ctc-hidden');
  }, 5000);
}

function ctcCloseDialog() {
  const contactModal = document.querySelector('.ctc-overlay-wrapper');
  contactModal.classList.remove('ctc-active');
}

function ctcOpenDialog() {
  const contactModal = document.querySelector('.ctc-overlay-wrapper');
  contactModal.classList.add('ctc-active');
}

window.ctcOpenDialog = ctcOpenDialog;
window.ctcCloseDialog = ctcCloseDialog;
window.ctcHandleFormSubmit = ctcHandleFormSubmit;