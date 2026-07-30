export const useDeadline = () => {
  const getDeadlineStatus = (deadline: Date | string) => {
    const now = new Date()
    const end = new Date(deadline)

    const diffMs = end.getTime() - now.getTime()
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))
    if (diffDays < 0) {
      return {
        text: "Pre-order telah ditutup",
        class: "bg-red-100 text-red-700",
      }
    }

    if (diffDays === 0) {
      return {
        text: "Berakhir hari ini",
        class: "bg-orange-100 text-orange-700",
      }
    }

    if (diffDays === 1) {
      return {
        text: "Berakhir besok",
        class: "bg-orange-100 text-orange-700",
      }
    }

    if (diffDays <= 7) {
      return {
        text: `Berakhir dalam ${diffDays} hari`,
        class: "bg-yellow-100 text-yellow-700",
      }
    }

    return {
      text: `Berakhir dalam ${diffDays} hari`,
      class: "bg-emerald-100 text-emerald-700",
    }
  }

  return {
    getDeadlineStatus,
  }
}
