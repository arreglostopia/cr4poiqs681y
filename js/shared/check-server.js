if (location.protocol === 'file:') {
  document.addEventListener('DOMContentLoaded', () => {
    const p = document.createElement('p');
    p.className = 'load-error';
    p.textContent = 'This page needs a server to load its data. Open it with Live Server or from your hosting.';
    document.body.append(p);
  });
}
