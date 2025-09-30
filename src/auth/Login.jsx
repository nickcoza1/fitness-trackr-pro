import { useState } from "react"
import { useAuth } from "./AuthContext"
import { useNavigate, Link } from "react-router-dom"

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    const formData = new FormData(e.currentTarget)
    const username = formData.get("username")
    const password = formData.get("password")
    try {
      await login({ username, password })
      navigate("/activities")
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <>
      <h1>Log in to your account</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Username
          <input type="text" name="username" required />
        </label>
        <label>
          Password
          <input type="password" name="password" required />
        </label>
        <button>Login</button>
        {error && <p role="alert">{error}</p>}
      </form>
      <p>Need an account? <Link to="/register">Register here.</Link></p>
    </>
  )
}
