/* Email signup for the free Post-Game Release sheets.
   One Kit form per sport. Paste each form's public action URL below
   (it looks like https://app.kit.com/forms/1234567/subscriptions).
   These are public form addresses, not secret keys.
   While any are empty, signup stays switched off everywhere on the site. */
(function () {
  var forms = {
    baseball: '',
    football: '',
    soccer: '',
    basketball: '',
    any: ''
  };
  var sheets = {
    baseball: 'baseball/',
    football: 'football/',
    soccer: 'soccer/',
    basketball: 'basketball/',
    any: 'any-sport/'
  };
  var pdfs = {
    baseball: 'pdf/Post-Game-Release_Baseball-Softball.pdf',
    football: 'pdf/Post-Game-Release_Football.pdf',
    soccer: 'pdf/Post-Game-Release_Soccer.pdf',
    basketball: 'pdf/Post-Game-Release_Basketball.pdf',
    any: 'pdf/Post-Game-Release_Any-Sport.pdf'
  };
  var names = {
    baseball: 'Baseball & Softball',
    football: 'Football',
    soccer: 'Soccer',
    basketball: 'Basketball',
    any: 'Any Sport'
  };
  var live = Object.keys(forms).every(function (k) { return /^https:\/\/app\.kit\.com\/forms\/\d+\/subscriptions$/.test(forms[k]); });

  function send(url, body, noCors) {
    return fetch(url, noCors
      ? { method: 'POST', body: body, mode: 'no-cors' }
      : { method: 'POST', body: body, headers: { 'Accept': 'application/json' } });
  }

  // Sends the email to the sport's form. Resolves when sent, rejects with a message.
  function subscribe(sport, email) {
    if (!live || !forms[sport]) return Promise.reject(new Error('Signup is not open yet.'));
    var body = new FormData();
    body.append('email_address', email);
    return send(forms[sport], body, false).then(function (r) {
      if (r.ok) return r;
      if (r.status === 422) throw new Error('That email address looks off. Check it and try again.');
      throw new Error('Something went wrong. Please try again in a minute.');
    }, function () {
      // The browser blocked reading the reply. Send it again without reading the reply.
      var again = new FormData();
      again.append('email_address', email);
      return send(forms[sport], again, true);
    });
  }

  window.TAL_SIGNUP = { live: live, forms: forms, sheets: sheets, pdfs: pdfs, names: names, subscribe: subscribe };
})();
