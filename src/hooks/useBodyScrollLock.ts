import { useEffect } from 'react'

// A shared, reference-counted lock so stacked overlays (mobile menu, modals,
// exit-intent popup) cannot clobber each other and leave the page unscrollable.

let lockCount = 0
let originalOverflow = ''

function lock() {
  if (typeof document === 'undefined') return
  if (lockCount === 0) {
    originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  lockCount += 1
}

function unlock() {
  if (typeof document === 'undefined') return
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) {
    document.body.style.overflow = originalOverflow
  }
}

export function useBodyScrollLock(active = true) {
  useEffect(() => {
    if (!active) return
    lock()
    return unlock
  }, [active])
}
