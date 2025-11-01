export function BackgroundDecoration() {
  return (
    <div className="bg-decoration absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
      <div className="bg-shape bg-shape-1 absolute w-[300px] h-[300px] bg-accent-green rounded-full opacity-10 -top-[150px] -right-[150px]" />
      <div className="bg-shape bg-shape-2 absolute w-[200px] h-[200px] bg-light-purple rounded-full opacity-10 -bottom-[100px] -left-[100px]" />
      <div className="bg-shape bg-shape-3 absolute w-[150px] h-[150px] bg-accent-green rounded-full opacity-10 top-1/2 left-[10%] -translate-y-1/2" />
    </div>
  )
}
