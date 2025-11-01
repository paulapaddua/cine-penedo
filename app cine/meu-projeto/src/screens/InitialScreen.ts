import { createBackgroundDecoration } from '../components/BackgroundDecoration';
import { createLogo } from '../components/Logo';

// Tela inicial
export function renderInitialScreen(): string {
  return `
    <div class="screen">
      ${createBackgroundDecoration()}
      <div class="screen-content">
        <!-- Logo centralizado com botão de login -->
        <div class="center-content">
          ${createLogo()}
          <button class="btn" id="loginBtn">
            Login
            <div class="arrow-down"></div>
          </button>
        </div>
      </div>
    </div>
  `;
}
