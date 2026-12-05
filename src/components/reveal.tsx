'use client';
import { motion, useReducedMotion } from 'motion/react';
export function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) { const reduce = useReducedMotion(); return <motion.div className={className} initial={reduce ? { opacity: 1 } : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: reduce ? 0 : .6, ease: [0.23, 1, 0.32, 1] }}>{children}</motion.div>; }
