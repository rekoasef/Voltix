import { SignUpForm } from '@/components/auth/sign-up-form'

export default function SignUpPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-black">
      {/* Fondo decorativo (Efectos de luz branding) */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-voltix-blue rounded-full mix-blend-screen filter blur-[128px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-voltix-accent rounded-full mix-blend-screen filter blur-[128px] opacity-10 pointer-events-none" />
      
      <div className="relative z-10 w-full">
        {/* Navbar simplificada o Logo */}
        <div className="absolute top-8 left-8 hidden md:block">
           <span className="text-2xl font-bold font-heading text-white tracking-wider">
             VOLTIX
           </span>
        </div>

        <SignUpForm />
      </div>
    </main>
  )
}