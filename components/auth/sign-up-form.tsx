'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createClientSupabaseClient } from '@/lib/supabase'
import { signUpSchema, type SignUpSchema } from '@/lib/validations/auth'
import { Loader2, Mail, Lock, UserPlus, AlertCircle } from 'lucide-react'
import Link from 'next/link'

export function SignUpForm() {
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)
  const supabase = createClientSupabaseClient()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpSchema>({
    resolver: zodResolver(signUpSchema),
  })

  const onSubmit = async (data: SignUpSchema) => {
    setServerError(null)
    
    // Llamada a Supabase Auth
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        // Redirige a nuestra ruta de callback después de verificar el email
        emailRedirectTo: `${location.origin}/auth/callback`,
      },
    })

    if (error) {
      setServerError(error.message)
      return
    }

    setIsSuccess(true)
  }

  if (isSuccess) {
    return (
      <div className="text-center space-y-4 animate-in fade-in zoom-in duration-500">
        <div className="w-16 h-16 bg-voltix-blue/10 rounded-full flex items-center justify-center mx-auto">
          <Mail className="w-8 h-8 text-voltix-blue" />
        </div>
        <h3 className="text-2xl font-bold text-white">¡Revisa tu correo!</h3>
        <p className="text-gray-400 max-w-sm mx-auto">
          Hemos enviado un enlace de confirmación a tu email. Por favor, haz clic en él para activar tu cuenta en <span className="text-voltix-blue font-bold">VOLTIX</span>.
        </p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md mx-auto p-8 rounded-2xl bg-voltix-dark border border-gray-800 shadow-2xl">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-heading text-white mb-2">Crear Cuenta</h2>
        <p className="text-gray-400 text-sm">Únete a la revolución tecnológica</p>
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
          <label className="text-sm font-medium text-gray-300 ml-1">Contraseña</label>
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

        {/* Confirm Password Field */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-300 ml-1">Confirmar Contraseña</label>
          <div className="relative group">
            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-500 group-focus-within:text-voltix-blue transition-colors" />
            <input
              {...register('confirmPassword')}
              type="password"
              placeholder="••••••••"
              className="w-full bg-black/50 border border-gray-700 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-voltix-blue focus:ring-1 focus:ring-voltix-blue transition-all"
            />
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 text-xs ml-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Server Error Message */}
        {serverError && (
          <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {serverError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-voltix-blue hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition-all transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              Crear Cuenta <UserPlus className="w-5 h-5" />
            </>
          )}
        </button>
      </form>
      
      <div className="mt-6 text-center text-sm text-gray-500">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="text-voltix-blue hover:text-voltix-accent font-semibold transition-colors">
          Inicia sesión aquí
        </Link>
      </div>
    </div>
  )
}