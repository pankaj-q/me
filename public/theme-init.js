try {
  if (localStorage.getItem('pk-portfolio-theme') === 'dark') {
    document.documentElement.classList.add('dark');
  }
} catch {
  // ignore storage access errors
}
