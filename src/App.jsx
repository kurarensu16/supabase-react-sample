import "./index.css"
import HomePage from "./pages/HomePage"
import AuthPage from "./pages/AuthPage"
import { useAuth } from "./hooks/useAuth"
import { signOut } from "./services/authService"

function App() {
  const { user } = useAuth()

  if (!user) {
    return <AuthPage />
  }

  return (
    <div>
      <button onClick={signOut}>Logout</button>
      <HomePage />
    </div>
  )
}

export default App
