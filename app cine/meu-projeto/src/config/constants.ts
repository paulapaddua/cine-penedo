// Constantes da aplicação

export const APP_CONFIG = {
  name: 'Cine Penedo',
  version: '1.0.0',
  colors: {
    primaryPurple: '#2D1B69',
    secondaryPurple: '#4A2C8A',
    lightPurple: '#6B46C1',
    accentGreen: '#10B981',
    white: '#FFFFFF',
    darkBg: '#1A0B3D',
  }
} as const;

export const ROUTES = {
  INITIAL: 'initial',
  USER_TYPE_MODAL: 'userTypeModal',
  ADMIN_LOGIN: 'adminLogin',
  CLIENT_LOGIN: 'clientLogin',
} as const;

