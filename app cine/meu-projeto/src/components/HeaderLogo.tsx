export function HeaderLogo() {
  return (
    <div className="flex items-center gap-3 justify-center">
      {/* Grid de 8 quadrados (2 linhas x 4 colunas) */}
      <div className="grid grid-cols-4 grid-rows-2 gap-1 w-12 h-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-sm"
          />
        ))}
      </div>
      {/* Texto cinePENEDO */}
      <span className="text-white text-2xl font-bold">cinePENEDO</span>
    </div>
  )
}
