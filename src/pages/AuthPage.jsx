import AuthForm from "../components/AuthForm"

export default function AuthPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-3 flex items-center justify-center">
          <span className="bg-indigo-100 p-3 rounded-full mr-3">
            🔑
          </span>
          Authentication
        </h1>
        <p className="text-lg text-gray-600 max-w-md mx-auto">
          Sign in or create an account to access your dashboard
        </p>
      </div>
      <div className="w-full max-w-md">
        <AuthForm />
      </div>
      <footer className="mt-12 text-center text-gray-500 text-sm">
        <p>Secure authentication powered by Supabase</p>
      </footer>
    </div>
  )
}