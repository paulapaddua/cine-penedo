import { createBackgroundDecoration } from '../components/BackgroundDecoration';
import { createLogo } from '../components/Logo';
import { createBackButton } from '../components/BackButton';

// Tela de seleção de tipo de usuário
export function renderUserTypeModal(): string {
  return `
    <div class="screen">
      ${createBackgroundDecoration()}
      ${createBackButton('backToInitial')}
      <div class="screen-content">
        <a href="#" class="logo" style="text-decoration: none; justify-content: center; margin-bottom: 50px;">
          ${createLogo()}
        </a>
        <div class="user-type-buttons">
          <button
            type="button"
            class="user-type-btn"
            id="adminBtn"
            data-action="adminLogin"
            aria-label="Entrar como Administrador"
          >
            <span>Administrador</span>
            <div class="arrow-right"></div>
          </button>

          <button
            type="button"
            class="user-type-btn"
            id="clientBtn"
            data-action="clientLogin"
            aria-label="Entrar como Cliente"
          >
            <span>Cliente</span>
            <div class="arrow-right"></div>
          </button>
        </div>
      </div>
    </div>
  `;
}

