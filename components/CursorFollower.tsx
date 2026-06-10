'use client'

import { motion, useSpring, useMotionValue } from 'motion/react'
import { useEffect, useState } from 'react'

export default function CursorFollower() {
  const [visible, setVisible] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 500, damping: 50 })
  const springY = useSpring(y, { stiffness: 500, damping: 50 })

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      if (!visible) setVisible(true)
    }
    const onLeave = () => setVisible(false)
    const onEnter = () => setVisible(true)
    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [x, y, visible])

  return (
    <motion.div
      className="cursor-follower"
      style={{ x: springX, y: springY, opacity: visible ? 1 : 0 }}
    />
  )
}
