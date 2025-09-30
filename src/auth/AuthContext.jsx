import { createContext, useContext, useState, useEffect } from "react"

const API = import.meta.env.VITE_API
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token") || null)

  useEffect(() => {
    if (token) localStorage.setItem("token", token)
    else localStorage.removeItem("token")
  }, [token])

  async function parse(res) {
    const text = await res.text()
    try { return JSON.parse(text) } catch { return text || null }
  }

  async function register(credentials) {
    const res = await fetch(API + "/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    })
    const data = await parse(res)
    if (!res.ok) throw new Error(typeof data === "string" ? data : data?.message || `HTTP ${res.status}`)
    setToken(data?.token ?? null)
    return data
  }

  async function login(credentials) {
    const res = await fetch(API + "/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentials),
    })
    const data = await parse(res)
    if (!res.ok) throw new Error(typeof data === "string" ? data : data?.message || `HTTP ${res.status}`)
    setToken(data?.token ?? null)
    return data
  }

  function logout() {
    setToken(null)
  }

  return (
    <AuthContext.Provider value={{ token, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
