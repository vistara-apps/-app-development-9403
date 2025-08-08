import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import { WorkspaceProvider } from './contexts/WorkspaceContext'
import AppShell from './components/layout/AppShell'
import Dashboard from './pages/Dashboard'
import Explorer from './pages/Explorer'
import Datasets from './pages/Datasets'
import Experiments from './pages/Experiments'
import Workspace from './pages/Workspace'
import Login from './pages/Login'
import { ProtectedRoute } from './components/auth/ProtectedRoute'

function App() {
  return (
    <Router>
      <AuthProvider>
        <WorkspaceProvider>
          <div className="min-h-screen bg-bg text-white">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/" element={
                <ProtectedRoute>
                  <AppShell>
                    <Dashboard />
                  </AppShell>
                </ProtectedRoute>
              } />
              <Route path="/explorer" element={
                <ProtectedRoute>
                  <AppShell>
                    <Explorer />
                  </AppShell>
                </ProtectedRoute>
              } />
              <Route path="/datasets" element={
                <ProtectedRoute>
                  <AppShell>
                    <Datasets />
                  </AppShell>
                </ProtectedRoute>
              } />
              <Route path="/experiments" element={
                <ProtectedRoute>
                  <AppShell>
                    <Experiments />
                  </AppShell>
                </ProtectedRoute>
              } />
              <Route path="/workspace" element={
                <ProtectedRoute>
                  <AppShell>
                    <Workspace />
                  </AppShell>
                </ProtectedRoute>
              } />
            </Routes>
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: 'hsl(256, 25%, 14%)',
                  color: 'white',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                },
              }}
            />
          </div>
        </WorkspaceProvider>
      </AuthProvider>
    </Router>
  )
}

export default App