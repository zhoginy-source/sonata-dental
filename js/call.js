(() => {
  const dialog = document.querySelector('#call-dialog');

  if (!dialog) return;

  let previousOverflow = '';
  let opener;

  document.querySelectorAll('[data-call-open]').forEach(button => {
    button.addEventListener('click', () => {
      if (dialog.open) return;

      opener = button;
      previousOverflow = document.body.style.overflow;

      dialog.showModal();
      document.body.style.overflow = 'hidden';
    });
  });

  dialog.querySelector('.booking-close').addEventListener('click', () => {
    dialog.close();
  });

  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  dialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;

    if (opener && opener.getClientRects().length) {
      opener.focus();
    }
  });
})();
