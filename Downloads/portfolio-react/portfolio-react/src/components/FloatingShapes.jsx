export default function FloatingShapes({ variant = 'default' }) {
  return (
    <div className={`floating-shapes fs-${variant}`} aria-hidden="true">
      <span className="shape shape-a" />
      <span className="shape shape-b" />
      <span className="shape shape-c" />
    </div>
  )
}
