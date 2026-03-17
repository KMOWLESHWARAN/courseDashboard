import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import { AuthProvider } from '@/context/AuthContext'
import { CourseProvider } from '@/context/CourseContext'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CourseProvider>
        <App />
        <Toaster position="top-right" richColors />
      </CourseProvider>
    </AuthProvider>
  </StrictMode>,
)
