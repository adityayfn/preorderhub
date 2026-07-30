export const formatDate = (value?: Date | string) => {
  if (!value) return "-"
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value))
}

export const formatRole = (role?: string) =>
  role === "SUPER_ADMIN" ? "Super Admin" : role === "ADMIN" ? "Admin" : "User"

export const formatStatus = (status?: string) =>
  status === "ACTIVE"
    ? "Active"
    : status === "SUSPENDED"
      ? "Suspended"
      : "Unknown"

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value)
