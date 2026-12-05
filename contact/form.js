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
    status.style.color = ''; status.textContent = 'Sending your message…';
    var done = false;
    function thanks() { if (!done) { done = true; location.href = '../thank-you/index.html'; } }
    // FormSubmit can take 10+ seconds to answer. keepalive lets the request finish even after we move on,
    // so the visitor goes to the thank-you page after a short wait instead of staring at "Sending…".
    var timer = setTimeout(thanks, 3500);
    fetch(ENDPOINT, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (String(j.success) === 'true') { clearTimeout(timer); thanks(); } else { throw new Error(j.message || 'fail'); } })
      .catch(function () {
        if (done) return;
        clearTimeout(timer); done = true;
        button.disabled = false; button.innerHTML = label;
        status.style.color = '#b00020';
        status.textContent = 'Sorry, your message could not be sent. Please email smartpsychotherapyclinic@gmail.com directly.';
      });
  }, true);
})();
