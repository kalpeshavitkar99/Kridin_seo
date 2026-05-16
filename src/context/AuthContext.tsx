'use client'
import { createContext, useContext, useEffect, useState } from 'react'
import { auth } from '@/lib/firebase'
import { User, onAuthStateChanged } from 'firebase/auth'
import { usePathname, useRouter } from 'next/navigation'

interface AuthContextType {
  user: User | null
  isAllowed: boolean
  loading: boolean
}

const allowedEmails = [
  'kridin1729@gmail.com',
  'anjalijha2k3@gmail.com',
  'officialarpitasalve@gmail.com',
  'kalpeshavitkar99@gmail.com'
]

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAllowed: false,
  loading: true
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isAllowed, setIsAllowed] = useState(false)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      const allowed = currentUser ? allowedEmails.includes(currentUser.email || '') : false
      setIsAllowed(allowed)
      setLoading(false)

      // Redirect logic for protected routes
      if (pathname?.startsWith('/admin') && !allowed && !loading) {
        router.push('/')
      }
    })

    return () => unsubscribe()
  }, [pathname, router])

  return (
    <AuthContext.Provider value={{ user, isAllowed, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)