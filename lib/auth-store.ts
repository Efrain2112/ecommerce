import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

interface User {
  id: string
  email: string
  name: string
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string) => Promise<boolean>
  logout: () => void
}

// Simulamos una base de datos simple en localStorage
const getUsers = (): User[] => {
  if (typeof window === 'undefined') return []
  const users = localStorage.getItem('users')
  if (!users) {
    // Seed initial users
    const initialUsers = [
      { id: '1', email: 'admin@test.com', name: 'Administrador' },
      { id: '2', email: 'user@test.com', name: 'Usuario de Prueba' }
    ]
    localStorage.setItem('users', JSON.stringify(initialUsers))
    return initialUsers
  }
  return JSON.parse(users)
}

const saveUsers = (users: User[]) => {
  if (typeof window === 'undefined') return
  localStorage.setItem('users', JSON.stringify(users))
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      
      login: async (email: string, password: string) => {
        // Simulamos una llamada a API
        await new Promise(resolve => setTimeout(resolve, 500))
        
        const users = getUsers()
        const user = users.find(u => u.email === email)
        
        if (user) {
          set({ user, isAuthenticated: true })
          return true
        }
        
        return false
      },
      
      register: async (email: string, password: string, name: string) => {
        // Simulamos una llamada a API
        await new Promise(resolve => setTimeout(resolve, 500))
        
        const users = getUsers()
        
        // Verificar si el usuario ya existe
        if (users.find(u => u.email === email)) {
          return false
        }
        
        const newUser: User = {
          id: Date.now().toString(),
          email,
          name
        }
        
        users.push(newUser)
        saveUsers(users)
        
        set({ user: newUser, isAuthenticated: true })
        return true
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false })
      }
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
)