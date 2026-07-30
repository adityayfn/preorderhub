// composables/useAlert.ts
import { onBeforeUnmount } from "vue"

export type AlertType = "success" | "error"

export interface AlertState {
  type: AlertType
  title: string
  message: string
}

export const useAlert = () => {
  // ✨ Ubah ref() menjadi useState() agar state-nya sinkron secara global
  const alert = useState<AlertState | null>("global-alert", () => null)

  // Gunakan useState juga untuk timer agar aman di sisi server/client
  const alertTimerState = useState<ReturnType<typeof setTimeout> | null>(
    "global-alert-timer",
    () => null,
  )

  const clearAlert = () => {
    if (alertTimerState.value) {
      clearTimeout(alertTimerState.value)
    }
    alertTimerState.value = null
    alert.value = null
  }

  const showAlert = (
    type: AlertType,
    title: string,
    message: string,
    duration = 3000,
  ) => {
    clearAlert()
    alert.value = { type, title, message }

    alertTimerState.value = setTimeout(() => {
      alert.value = null
    }, duration)
  }

  onBeforeUnmount(() => {
    // Opsional: Batalkan timer saat komponen dihancurkan
  })

  return {
    alert,
    clearAlert,
    showAlert,
  }
}
