// Click a case image to open it full size; close with the button, a click outside or Esc.
(function () {
  var imgs = document.querySelectorAll('.gallery img, .cover');
  if (!imgs.length) return;
  var box = document.createElement('dialog');
  box.className = 'lightbox';
  box.innerHTML = '<button type="button" class="lightbox-close" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  box.querySelector('.lightbox-close').addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  imgs.forEach(function (img) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    var open = function () { big.src = img.currentSrc || img.src; big.alt = img.alt; box.showModal(); };
    img.addEventListener('click', open);
    img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
})();
