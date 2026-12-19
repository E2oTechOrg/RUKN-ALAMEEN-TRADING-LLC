/* Edit the header and footer ONCE here; every page updates. */
(function () {
 var EMAILS = [
  'sales@ruknalameentrading.com',
  'finance@ruknalameentrading.com'
];          // <- put your real email
  var PHONE = '+971551525576';
  var PHONE_TEXT = '+971 55 152 5576';

  var links = [
    ['index.html', 'Home'],
    ['about.html', 'About'],
    ['product_list.html', 'Services'],
    ['contact.html', 'Contact']
  ];
  var current = location.pathname.split('/').pop() || 'index.html';

  var header =
    '<div class="wrap nav">' +
      '<a class="logo" href="index.html"><img src="img/Rukn_Alameen_Trading_Logo_v1.png" alt="Rukn Alameen Trading"></a>' +
      '<button class="burger" id="rk-burger" aria-label="Open menu" aria-expanded="false"><span></span></button>' +
      '<ul class="menu" id="rk-menu">' +
        links.map(function (l) {
          return '<li><a href="' + l[0] + '"' + (l[0] === current ? ' class="active"' : '') + '>' + l[1] + '</a></li>';
        }).join('') +
      '</ul>' +
    '</div>';

  var footer =
    '<div class="wrap fgrid">' +
      '<div class="flogo"><a href="index.html"><img src="img/Rukn_Alameen_Trading_Logo.png" alt="Rukn Alameen Trading"></a>' +
        '<p>Your trusted partner for quality building materials, hardware, pipes and fittings.</p></div>' +
      '<div><h4>Company</h4><ul><li><a href="index.html">Home</a></li><li><a href="about.html">About us</a></li><li><a href="product_list.html">Products</a></li><li><a href="contact.html">Contact us</a></li></ul></div>' +
      '<div><h4>Policies</h4><ul><li><a href="privacy.html">Privacy policy</a></li><li><a href="terms.html">Terms and conditions</a></li><li><a href="payment.html">Payment policy</a></li><li><a href="shipping.html">Shipping policy</a></li><li><a href="refund.html">Refund policy</a></li></ul></div>' +
      '<div><h4>Contact us</h4><ul>' +
        '<li class="ci">' +
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3" y="5" width="18" height="14" rx="2"/>' +
    '<path d="m3 7 9 6 9-6"/>' +
  '</svg>' +
  '<div>' +
    EMAILS.map(function(email) {
      return '<a href="mailto:' + email + '">' + email + '</a>';
    }).join('<br>') +
  '</div>' +
'</li>'  +
        '<li class="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg><a href="tel:' + PHONE + '">' + PHONE_TEXT + '</a></li>' +
        '<li class="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg><span>Khalid Mohammad Abdulla Alzahid Building</span></li>' +
      '</ul></div>' +
    '</div>' +
    '<div class="copy wrap"><span>&copy; ' + new Date().getFullYear() + ' RUKN ALAMEEN TRADING L.L.C. All rights reserved.</span>' +
      '<div>Made with ❤️ by<a href="https://e2o.world/" target="_blank" rel="noopener">E2o Tech</a></div></div>';

  function ready(fn) { document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn); }

  ready(function () {
    document.body.classList.add('rukn');
    var h = document.getElementById('rk-header'), f = document.getElementById('rk-footer');
    if (h) h.innerHTML = header;
    if (f) f.innerHTML = footer;

    var bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);
    function onScroll() {
      var y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      if (h) h.classList.toggle('scrolled', y > 50);
      bar.style.width = (max > 0 ? y / max * 100 : 0) + '%';
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    var b = document.getElementById('rk-burger'), m = document.getElementById('rk-menu');
    if (b) {
      b.onclick = function () { var o = m.classList.toggle('open'); b.classList.toggle('open', o); b.setAttribute('aria-expanded', o); };
      m.addEventListener('click', function (e) { if (e.target.tagName === 'A') { m.classList.remove('open'); b.classList.remove('open'); } });
    }

    var els = document.querySelectorAll('.rv');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
      els.forEach(function (e) { io.observe(e); });
    } else { els.forEach(function (e) { e.classList.add('in'); }); }
  });
})();
