import { useCallback, useEffect, useState } from 'react'
import { KEYS } from '@/services/storage'

export function useExitIntent(enabled = true) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!enabled) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const seen = window.sessionStorage.getItem(KEYS.exitIntent)
    if (seen) return

    let armed = false
    const armTimer = window.setTimeout(() => {
      armed = true
    }, 8000)

    const onMouseOut = (event: MouseEvent) => {
      if (!armed) return
      if (event.relatedTarget) return
      if (event.clientY > 4) return
      window.sessionStorage.setItem(KEYS.exitIntent, '1')
      setOpen(true)
      document.removeEventListener('mouseout', onMouseOut)
    }

    document.addEventListener('mouseout', onMouseOut)
    return () => {
      window.clearTimeout(armTimer)
      document.removeEventListener('mouseout', onMouseOut)
    }
  }, [enabled])

  const close = useCallback(() => setOpen(false), [])

  return { open, close }
}
