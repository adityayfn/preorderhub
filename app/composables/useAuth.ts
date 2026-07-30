import type { User } from "@supabase/supabase-js"

export const useAuth = () => {
  const user = useState<User | null>("auth-user")
  const ready = useState<boolean>("auth-ready")

  return {
    user,
    ready,
  }
}
