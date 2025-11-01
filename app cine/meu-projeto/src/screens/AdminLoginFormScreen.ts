import { createBackgroundDecoration } from '../components/BackgroundDecoration';
import { createLogo } from '../components/Logo';
import { createBackButton } from '../components/BackButton';

// Tela de login real do administrador (com formulário)
export function renderAdminLoginFormScreen(): string {
  return `
    <div class="screen">
      ${createBackgroundDecoration()}
      ${createBackButton('backToUserType')}
      <div class="screen-content">
        <a href="#" class="logo" style="text-decoration: none; justify-content: center; margin-bottom: 40px;">
          ${createLogo()}
        </a>
        <div class="login-form">
          <div class="input-group">
            <label class="input-label" for="adminUsername">usuário</label>
            <input type="text" id="adminUsername" class="input-field" placeholder="Digite seu usuário">
          </div>
          <div class="input-group">
            <label class="input-label" for="adminPassword">senha</label>
            <div class="password-input">
              <input type="password" id="adminPassword" class="input-field" placeholder="Digite sua senha">
              <button type="button" class="password-toggle" id="adminPasswordToggle">👁️</button>
            </div>
          </div>
          <div class="forgot-password">
            <a href="#" class="link">esqueceu a senha?</a>
          </div>
          <div class="form-actions">
            <button class="btn" id="adminLoginFormBtn">Login</button>
          </div>
        </div>
      </div>
    </div>
  `;
}
