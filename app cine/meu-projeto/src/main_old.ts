import './styles/main.css'
import { renderInitialScreen } from './screens/InitialScreen';
import { renderUserTypeModal } from './screens/UserTypeModal';
import { renderAdminLoginScreen } from './screens/AdminLoginScreen';
import { renderClientLoginScreen } from './screens/ClientLoginScreen';
import { NavigationManager } from './utils/navigation';
import { attachPasswordToggle, attachLoginHandler } from './utils/domUtils';

// Estado da aplicação
let currentScreen: 'initial' | 'userTypeModal' | 'adminLogin' | 'clientLogin' = 'initial';
const app = document.querySelector<HTMLDivElement>('#app')!;
const navigation = new NavigationManager(app);

// Handler global de eventos

function handleGlobalClick(event: Event): void {
  const target = event.target as HTMLElement | null;
  if (!target) return;

  console.log('Clique detectado em:', target.tagName, target.id, target.className);

  // Botão de login na tela inicial
  if (target.id === 'loginBtn' || target.closest('#loginBtn')) {
    event.preventDefault();
    console.log('Navegando para seleção de usuário...');
    currentScreen = 'userTypeModal';
    navigation.setCurrentScreen('userTypeModal');
    renderCurrentScreen();
    return;
  }

  // Botão de voltar para tela inicial
  if (target.id === 'backToInitial' || target.closest('#backToInitial')) {
    event.preventDefault();
    console.log('Voltando para tela inicial...');
    currentScreen = 'initial';
    navigation.setCurrentScreen('initial');
    renderCurrentScreen();
    return;
  }

  // Botão de voltar para seleção de usuário
  if (target.id === 'backToUserType' || target.closest('#backToUserType')) {
    event.preventDefault();
    console.log('Voltando para seleção de usuário...');
    currentScreen = 'userTypeModal';
    navigation.setCurrentScreen('userTypeModal');
    renderCurrentScreen();
    return;
  }

  // Botão de administrador
  if (target.id === 'adminBtn' || target.closest('#adminBtn') || target.closest('[data-action="adminLogin"]')) {
    event.preventDefault();
    console.log('Navegando para login do administrador...');
    currentScreen = 'adminLogin';
    navigation.setCurrentScreen('adminLogin');
    renderCurrentScreen();
    return;
  }

  // Botão de cliente
  if (target.id === 'clientBtn' || target.closest('#clientBtn') || target.closest('[data-action="clientLogin"]')) {
    event.preventDefault();
    console.log('Navegando para login do cliente...');
    currentScreen = 'clientLogin';
    navigation.setCurrentScreen('clientLogin');
    renderCurrentScreen();
    return;
  }
}

// Expor helper global de navegação como fallback (ex.: onclick inline)
(window as any).navigateTo = (screen: 'initial' | 'userTypeModal' | 'adminLogin' | 'clientLogin') => {
  currentScreen = screen;
  navigation.setCurrentScreen(screen);
  renderCurrentScreen();
};

// Função para renderizar a tela atual
function renderCurrentScreen(): void {
  console.log('Renderizando tela:', currentScreen);
  switch (currentScreen) {
    case 'initial':
      app.innerHTML = renderInitialScreen();
      break;
    case 'userTypeModal':
      app.innerHTML = renderUserTypeModal();
      break;
    case 'adminLogin':
      app.innerHTML = renderAdminLoginScreen();
      break;
    case 'clientLogin':
      app.innerHTML = renderClientLoginScreen();
      break;
  }
  attachEventListeners();
}

// Função para anexar event listeners
function attachEventListeners(): void {
  // Remove todos os listeners anteriores
  app.removeEventListener('click', handleGlobalClick);
  
  // Adiciona um único listener global que captura todos os cliques
  app.addEventListener('click', handleGlobalClick);

  // Toggle de visibilidade da senha
  attachPasswordToggle('adminPasswordToggle');
  attachPasswordToggle('clientPasswordToggle');

  // Botões de login
  attachLoginHandler('adminLoginBtn', 'adminUsername', 'adminPassword', 'administrador');
  attachLoginHandler('clientLoginBtn', 'clientUsername', 'clientPassword', 'cliente');
}

// Inicializar a aplicação
renderCurrentScreen();