document.addEventListener('DOMContentLoaded', () => {
  // Copy BibTeX
  const copyBtn = document.getElementById('copy-bib');
  const bibCode = document.getElementById('bib-code');
  if (copyBtn && bibCode) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(bibCode.textContent).then(() => {
        copyBtn.textContent = 'Copied!';
        setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
      });
    });
  }
});
