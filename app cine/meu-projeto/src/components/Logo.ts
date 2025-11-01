// Componente Logo reutilizável
export function createLogo(size: 'normal' | 'small' = 'normal'): string {
  const sizeClass = size === 'small' ? 'small' : '';
  return `
    <div class="logo-container ${sizeClass}">
      <img src="/src/img/Vector.svg" alt="Cine Penedo Logo" class="logo-svg" />
    </div>
  `;
}

