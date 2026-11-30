// Contact form: sends the message to the clinic inbox via FormSubmit (AJAX),
// so visitors never see FormSubmit's own pages, and a clear error shows if sending fails.
(function () {
  var form = document.querySelector('form[name="contact"]');
  if (!form) return;

  var ENDPOINT = 'https://formsubmit.co/ajax/smartpsychotherapyclinic@gmail.com';
  var status = document.createElement('p');
  status.className = 'small';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  form.appendChild(status);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var button = form.querySelector('button[type="submit"]');
    var label = button.textContent;
    button.disabled = true;
    button.textContent = 'Sending...';
    status.textContent = '';

    var data = {};
    new FormData(form).forEach(function (value, key) { data[key] = value; });

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data)
    })
      .then(function (res) { return res.json(); })
      .then(function (json) {
        if (String(json.success) === 'true') {
          window.location.href = '/thank-you/';
        } else {
          throw new Error(json.message || 'Send failed');
        }
      })
      .catch(function () {
        button.disabled = false;
        button.textContent = label;
        status.style.color = '#b00020';
        status.textContent = 'Sorry, your message could not be sent. Please email us at smartpsychotherapyclinic@gmail.com.';
      });
  });
})();
