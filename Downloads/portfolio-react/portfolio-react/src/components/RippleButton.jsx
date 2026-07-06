import { useRef } from 'react'

/**
 * A polymorphic button/link that adds a material-style ripple
 * on click/tap without any extra dependencies.
 */
export default function RippleButton({
  as = 'button',
  className = '',
  children,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ...rest
}) {
  const ref = useRef(null)

  const spawnRipple = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height) * 1.4
    const ripple = document.createElement('span')
    ripple.className = 'ripple'
    ripple.style.width = ripple.style.height = `${size}px`
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`
    el.appendChild(ripple)
    ripple.addEventListener('animationend', () => ripple.remove())
  }

  const handleClick = (e) => {
    spawnRipple(e)
    onClick?.(e)
  }

  const Tag = as === 'a' ? 'a' : 'button'
  const tagProps = as === 'a'
    ? { href, target, rel }
    : { type }

  return (
    <Tag
      ref={ref}
      className={`ripple-host ${className}`}
      onClick={handleClick}
      {...tagProps}
      {...rest}
    >
      {children}
    </Tag>
  )
}
