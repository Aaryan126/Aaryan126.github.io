import { useEffect } from 'react'
import { useReducedMotion } from 'framer-motion'
import { startSignals } from '../lib/signals'

export function useSignals() {
  const reducedMotion = useReducedMotion()
  useEffect(() => startSignals({ still: Boolean(reducedMotion) }), [reducedMotion])
}
