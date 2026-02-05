import { createContext, useContext, useState } from 'react'

interface AuthContextProps {
  children: React.ReactNode
}

const AuthContext = createContext<{ isAuthenticated: boolean }>({
  isAuthenticated: false,
})

export const AuthProvider = ({ children }: AuthContextProps) => {
  const [isAuthenticated] = useState<boolean>(false)

  return <AuthContext.Provider value={{ isAuthenticated }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
