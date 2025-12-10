import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'

// Cliente para componentes del lado del cliente (Client Components)
export const createClientSupabaseClient = () => {
  return createClientComponentClient()
}

// Nota: Para Server Components y Server Actions crearemos clientes específicos
// usando cookies() en las siguientes fases para garantizar seguridad.