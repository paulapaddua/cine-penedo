import { createBackgroundDecoration } from '../components/BackgroundDecoration';
import { createLogo } from '../components/Logo';

// Tela de login do administrador (conforme a imagem)
export function renderAdminLoginScreen(): string {
  return `
    <div class="screen">
      ${createBackgroundDecoration()}
      <div class="login-header">
        <span class="login-title">login admin</span>
      </div>
      <div class="login-container">
        <div class="login-panel">
          <div class="login-logo">
            ${createLogo()}
          </div>
          <div class="login-form">
            <div class="input-group">
              <label class="input-label" for="adminUsername">usuário</label>
              <input type="text" id="adminUsername" class="input-field" placeholder="">
            </div>
            <div class="input-group">
              <label class="input-label" for="adminPassword">senha</label>
              <div class="password-input">
                <input type="password" id="adminPassword" class="input-field" placeholder="">
                <button type="button" class="password-toggle" id="adminPasswordToggle">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </button>
              </div>
            </div>
            <div class="forgot-password">
              <a href="#" class="link">esqueceu a senha?</a>
            </div>
            <div class="form-actions">
              <button class="login-btn" id="adminLoginBtn">
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

