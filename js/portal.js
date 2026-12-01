document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copyDeclarationBtn');
  const declarationText = document.getElementById('declarationText');

  if (copyBtn && declarationText) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(declarationText.innerText.trim()).then(() => {
        const original = copyBtn.textContent;
        copyBtn.textContent = 'COPIADO!';
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 2000);
      });
    });
  }
});
