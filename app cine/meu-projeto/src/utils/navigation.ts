// Utilitários de navegação
export type ScreenType = 'initial' | 'userTypeModal' | 'adminLogin' | 'adminLoginForm' | 'clientLogin';

export class NavigationManager {
  private currentScreen: ScreenType = 'initial';
  private app: HTMLElement;

  constructor(app: HTMLElement) {
    this.app = app;
  }

  setCurrentScreen(screen: ScreenType): void {
    this.currentScreen = screen;
  }

  getCurrentScreen(): ScreenType {
    return this.currentScreen;
  }

  renderCurrentScreen(): void {
    // Esta função será implementada no main.ts
    // para evitar dependências circulares
  }
}

