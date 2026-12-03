import type { ReactNode } from 'react'
import { motion, type HTMLMotionProps, type Variants } from 'motion/react'
import { ease, itemVariants } from '@/lib/motion'

/**
 * Scroll animations (Motion, formerly Framer Motion).
 * Everything plays once as it enters the screen. Visitors who ask their system for
 * reduced motion get no movement: <MotionConfig reducedMotion="user"> in Layout.
 */

const tags = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  figure: motion.figure,
  ul: motion.ul,
  ol: motion.ol,
  li: motion.li,
  p: motion.p,
}
type Tag = keyof typeof tags

type Base = Omit<HTMLMotionProps<'div'>, 'children'> & { as?: Tag; children?: ReactNode }

const viewport = { once: true, margin: '0px 0px -12% 0px' }

/** Fades and rises into place when scrolled into view */
export function Reveal({ as = 'div', delay = 0, y = 28, x = 0, children, ...rest }: Base & { delay?: number; y?: number; x?: number }) {
  const C = tags[as] as typeof motion.div
  return (
    <C
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={viewport}
      transition={{ duration: 0.8, ease, delay }}
      {...rest}
    >
      {children}
    </C>
  )
}

const container = (gap: number, delay: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

/** A list or grid whose children (<StaggerItem>) come in one after another */
export function Stagger({ as = 'div', gap = 0.09, delay = 0, children, ...rest }: Base & { gap?: number; delay?: number }) {
  const C = tags[as] as typeof motion.div
  return (
    <C initial="hidden" whileInView="show" viewport={viewport} variants={container(gap, delay)} {...rest}>
      {children}
    </C>
  )
}

export function StaggerItem({ as = 'div', children, ...rest }: Base) {
  const C = tags[as] as typeof motion.div
  return (
    <C variants={itemVariants} {...rest}>
      {children}
    </C>
  )
}
