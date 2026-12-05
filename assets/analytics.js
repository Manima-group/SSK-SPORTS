/* =====================================================================
   Google Analytics 4 for SSK Sports Surfaces
   ---------------------------------------------------------------------
   1) Create a GA4 property at https://analytics.google.com
      (Admin → Create → Property → Web data stream → your domain).
   2) Copy the Measurement ID (looks like G-AB12CD34EF) and paste it below.
   Nothing is sent to Google until a real ID is set, and never from a local file.

   Events this site sends (see them in GA4 → Reports → Engagement → Events):
     generate_lead     – site-visit form sent   (mark this as a Key event)
     call_click        – someone tapped a phone number
     whatsapp_click    – someone tapped WhatsApp
     book_visit_click  – someone tapped a "Book a site visit" button
     form_error        – the form failed to send
   ===================================================================== */
(function () {
  var GA_ID = 'G-XXXXXXXXXX';

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.sskTrack = function (name, params) { window.gtag('event', name, params || {}); };

  var live = /^G-[A-Z0-9]{4,}$/.test(GA_ID) && GA_ID !== 'G-XXXXXXXXXX' && location.protocol !== 'file:';
  if (!live) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var where = { page: location.pathname, link_text: (a.textContent || '').trim().slice(0, 60) };
    if (href.indexOf('tel:') === 0) window.sskTrack('call_click', where);
    else if (/wa\.me|whatsapp/i.test(href)) window.sskTrack('whatsapp_click', where);
    else if (/#quote$/.test(href)) window.sskTrack('book_visit_click', where);
  }, true);
})();
