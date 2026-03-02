export function LoginPage() {
  const handleLogin = () => {
    // Redirect to Spring Boot which initiates Mural OAuth2 flow
    window.location.href = '/oauth2/authorization/mural'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-700 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-10 flex flex-col items-center gap-6 max-w-md w-full">
        <div className="text-4xl font-bold text-slate-800">Mural Analyzer</div>
        <p className="text-slate-500 text-center">
          Connect your Mural workspace to read sticky notes and analyze them with Azure OpenAI.
        </p>
        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors"
        >
          Login with Mural
        </button>
        <p className="text-xs text-slate-400 text-center">
          You will be redirected to Mural to authorize this application.
        </p>
      </div>
    </div>
  )
}
