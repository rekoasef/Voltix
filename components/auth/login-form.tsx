'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { createClientSupabaseClient } from '@/lib/supabase'
import { signInSchema, type SignInSchema } from '@/lib/validations/auth'
import { Loader2, Mail, Lock, LogIn, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export function LoginForm() {
  const router = useRouter()
  const [serverError, setServerError] = useState<string | null>(null)
  const supabase = createClientSupabaseClient()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInSchema>({
    resolver: zodResolver(signInSchema),
  })

  const onSubmit = async (data: SignInSchema) => {
    setServerError(null)
    
    // Autenticación con Supabase
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    })

    if (error) {
      // Mensaje amigable si las credenciales fallan
      setServerError('Email o contraseña incorrectos.')
      return
    }

    // Actualizamos la vista y redirigimos al home
    router.refresh()
    router.push('/') 
  }

  return (
    <div className="w-full max-w-md mx-auto p-8 rounded-2xl bg-voltix-dark border border-gray-800 shadow-2xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-heading text-white mb-2">Bienvenido</h2>
        <p className="text-gray-400 text-sm">Ingresa a tu cuenta VOLTIX</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        
        {/* Email Field */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300 ml-1">Email</label>
          <div className="relative group">
            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-500 group-focus-within:text-voltix-blue transition-colors" />
            <input
              {...register('email')}
              type="email"
              placeholder="nombre@ejemplo.com"
              className="w-full bg-black/50 border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-voltix-blue focus:ring-1 focus:ring-voltix-blue transition-all"
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs ml-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.email.message}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-sm font-medium text-gray-300 ml-1">Contraseña</label>
            <Link href="#" className="text-xs text-voltix-blue hover:underline">
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <div className="relative group">
            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-500 group-focus-within:text-voltix-blue transition-colors" />
            <input
              {...register('password')}
              type="password"
              placeholder="••••••••"
              className="w-full bg-black/50 border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-voltix-blue focus:ring-1 focus:ring-voltix-blue transition-all"
            />
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs ml-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.password.message}
            </p>
          )}
        </div>

        {/* Server Error Message */}
        {serverError && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-2 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-voltix-blue hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(20,123,255,0.3)] hover:shadow-[0_0_25px_rgba(20,123,255,0.5)]"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Ingresar <LogIn className="w-5 h-5" />
            </>
          )}
        </button>
      </form>
      
      <div className="mt-6 text-center text-sm text-gray-500">
        ¿No tienes cuenta?{' '}
        <Link href="/signup" className="text-voltix-blue hover:text-voltix-accent font-semibold transition-colors">
          Regístrate gratis
        </Link>
      </div>
    </div>
  )
}