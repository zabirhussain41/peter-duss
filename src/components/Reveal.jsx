import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger, useGSAP)
export default function Reveal({ children, className = '', delay = 0, y = 48 }) {
  const root = useRef(null)
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { gsap.set(root.current, { opacity: 1, y: 0 }); return }
    gsap.fromTo(root.current, { opacity: 0, y }, { opacity: 1, y: 0, delay, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 88%', once: true } })
  }, { scope: root })
  return <div ref={root} className={className}>{children}</div>
}
