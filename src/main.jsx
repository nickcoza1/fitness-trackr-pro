import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.jsx"
import { BrowserRouter } from "react-router-dom"
import { AuthProvider } from "./auth/AuthContext"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"

const qc = new QueryClient()

createRoot(document.getElementById("root")).render(
  <AuthProvider>
    <QueryClientProvider client={qc}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </AuthProvider>
)
