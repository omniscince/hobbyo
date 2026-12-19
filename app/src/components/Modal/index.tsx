import { useEffect, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import './style.css'

export default function Modal({ title, children, onClose }: {
  title: string
  children: ReactNode
  onClose: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])

  return (
    <dialog
      ref={dialog}
      className="hobbyo-modal"
      aria-labelledby={titleId}
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose() }}
    >
      <section className="hobbyo-modal__body">
        <div className="hobbyo-modal__header">
          <h2 id={titleId}>{title}</h2>
          <button type="button" onClick={onClose} aria-label="Закрыть">×</button>
        </div>
        {children}
      </section>
    </dialog>
  )
}
