import { useEffect, useRef } from 'react'
import gsap from 'gsap'
export default function Cursor() {
  const cursor = useRef(null), label = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const node = cursor.current, x = gsap.quickTo(node, 'x', { duration: .38, ease: 'power3.out' }), y = gsap.quickTo(node, 'y', { duration: .38, ease: 'power3.out' })
    const move = e => { x(e.clientX); y(e.clientY); gsap.to(node, { opacity: 1, duration: .2 }) }
    const over = e => { const target = e.target.closest('[data-cursor]'), text = target?.dataset.cursor; label.current.textContent = text || ''; node.classList.toggle('cursor--active', Boolean(text)) }
    const leave = () => gsap.to(node, { opacity: 0, duration: .2 })
    window.addEventListener('mousemove', move); document.addEventListener('mouseover', over); document.documentElement.addEventListener('mouseleave', leave)
    return () => { window.removeEventListener('mousemove', move); document.removeEventListener('mouseover', over); document.documentElement.removeEventListener('mouseleave', leave) }
  }, [])
  return <div className="cursor" ref={cursor} aria-hidden="true"><span ref={label} /></div>
}
