'use client'

import { useNetworkStore } from '@/store/networkStore'

export default function NewTaskButton() {
  const isOnline = useNetworkStore((s) => s.isOnline)

  const handleClick = () => {
    if (!isOnline) return
    // Call the KanbanBoard's modal opener registered in the hydration effect
    if (typeof window !== 'undefined' && (window as any).__spiroOpenCreateTask) {
      ;(window as any).__spiroOpenCreateTask()
    }
  }

  return (
    <button
      id="btn-new-task"
      onClick={handleClick}
      disabled={!isOnline}
      title={!isOnline ? 'Sin conexión — no puedes crear tareas ahora' : undefined}
      className="btn-primary py-2 px-4 text-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-auto"
    >
      + Nueva Tarea
    </button>
  )
}

