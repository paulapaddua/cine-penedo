// Utilitários para manipulação do DOM

export function attachPasswordToggle(elementId: string): void {
  const toggle = document.getElementById(elementId);
  if (toggle) {
    toggle.addEventListener('click', () => {
      const passwordInput = document.getElementById(elementId.replace('Toggle', '')) as HTMLInputElement;
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggle.textContent = '🙈';
      } else {
        passwordInput.type = 'password';
        toggle.textContent = '👁️';
      }
    });
  }
}

export function attachLoginHandler(buttonId: string, usernameId: string, passwordId: string, userType: string): void {
  const loginBtn = document.getElementById(buttonId);
  if (loginBtn) {
    loginBtn.addEventListener('click', () => {
      const username = (document.getElementById(usernameId) as HTMLInputElement).value;
      const password = (document.getElementById(passwordId) as HTMLInputElement).value;
      
      if (username && password) {
        alert(`Login de ${userType} realizado com sucesso!`);
        // Aqui você pode redirecionar para a área específica
      } else {
        alert('Por favor, preencha todos os campos.');
      }
    });
  }
}

