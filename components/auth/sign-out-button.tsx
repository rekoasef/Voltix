'use client'

import { createClientSupabaseClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import { LogOut, Loader2 } from 'lucide-react'
import { useState } from 'react'

export function SignOutButton() {
  const router = useRouter()
  const supabase = createClientSupabaseClient()
  const [isLoading, setIsLoading] = useState(false)

  const handleSignOut = async () => {
    setIsLoading(true)
    await supabase.auth.signOut()
    router.refresh()
    router.push('/login')
    setIsLoading(false)
  }

  return (
    <button
      onClick={handleSignOut}
      disabled={isLoading}
      className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 px-3 py-2 rounded-md transition-colors"
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <LogOut className="w-4 h-4" />
      )}
      <span>Cerrar Sesión</span>
    </button>
  )
}