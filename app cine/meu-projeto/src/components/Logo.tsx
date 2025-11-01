export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`logo-container flex items-center justify-center ${className}`}>
      <img
        src="/img/Vector.svg"
        alt="Cine Penedo Logo"
        className="logo-svg max-w-[300px] w-full h-auto drop-shadow-lg"
        style={{ width: '300px', height: 'auto' }}
      />
    </div>
  )
}
