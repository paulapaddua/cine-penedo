// Componente de botão de voltar
export function createBackButton(id: string): string {
  return `
    <button class="back-button" id="${id}">
      ←
    </button>
  `;
}
