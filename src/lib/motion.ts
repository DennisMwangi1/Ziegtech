import type { Variants } from 'motion/react'

/** Shared easing: quick start, long soft landing */
export const ease = [0.22, 1, 0.36, 1] as const

/** One item of a <Stagger> list */
export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
}
