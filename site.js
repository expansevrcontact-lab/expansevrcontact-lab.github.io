// Points the big button at the visitor's own system when that download exists.
(() => {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|Android/.test(ua)) return;
  const id = /Mac/.test(ua) ? 'mac' : /Windows/.test(ua) ? 'windows' : /Linux/.test(ua) ? 'linux' : '';
  const row = id && document.getElementById(id);
  if (!row) return;
  row.classList.add('yours');
  const link = row.querySelector('a.btn'), big = document.getElementById('main-download');
  if (link) { big.href = link.getAttribute('href'); big.setAttribute('download', ''); big.textContent = link.textContent; }
})();
