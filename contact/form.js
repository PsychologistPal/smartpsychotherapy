// Contact form: sends to the clinic inbox through FormSubmit (AJAX), then shows the thank-you page.
(function () {
  var form = document.querySelector('form[name="contact"]');
  if (!form) return;
  var ENDPOINT = 'https://formsubmit.co/ajax/smartpsychotherapyclinic@gmail.com';
  var status = form.querySelector('.form-status');
  document.addEventListener('submit', function (e) { if (e.target !== form) return; e.stopImmediatePropagation();
    e.preventDefault();
    status.style.color = ''; status.textContent = '';
    var bad = [].filter.call(form.querySelectorAll('[required]'), function (el) { return !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value)); });
    form.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
    if (bad.length) {
      bad.forEach(function (el) { el.setAttribute('aria-invalid', 'true'); });
      status.style.color = '#b00020'; status.textContent = 'Please fill in your first name, a valid email, and what you are interested in.';
      bad[0].focus(); return;
    }
    var button = form.querySelector('button[type="submit"]'), label = button.innerHTML;
    button.disabled = true; button.textContent = 'Sending…';
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    data._subject = 'New inquiry: ' + (data.service || 'website') + ' (' + (data.first_name || '') + ')';
    data._template = 'table';
    data._captcha = 'false';
    data._replyto = data.email;
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (String(j.success) === 'true') { location.href = '../thank-you/index.html'; } else { throw new Error(j.message || 'fail'); } })
      .catch(function () {
        button.disabled = false; button.innerHTML = label;
        status.style.color = '#b00020';
        status.textContent = 'Sorry, your message could not be sent. Please email smartpsychotherapyclinic@gmail.com directly.';
      });
  }, true);
})();
