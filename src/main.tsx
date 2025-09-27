import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Training from './Training'
import { ClerkProvider } from '@clerk/clerk-react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { SignIn } from "@clerk/clerk-react"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}>
      <BrowserRouter>
       <Routes>
  <Route path="/" element={<App />} />
  <Route path="/training" element={<Training />} />
  <Route
    path="/login"
    element={
      <div
        style={{
          background: "#18122B",
          minHeight: "100vh",
          width: "100vw",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2vw"
        }}
      >
        <SignIn
          appearance={{
            elements: {
              card: {
                maxWidth: "350px",
                minWidth: "0",
                width: "100%",
                borderRadius: "16px",
                boxSizing: "border-box"
              }
            }
          }}
        />
      </div>
    }
  />
</Routes>
      </BrowserRouter>
    </ClerkProvider>
  </StrictMode>,
)
