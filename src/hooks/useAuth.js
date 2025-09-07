import { useEffect, useState } from "react"
import { supabase } from "../services/supabaseClient"

export function useAuth() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Get current user
    const currentUser = supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
    })

    // Listen for changes
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  return { user }
}
