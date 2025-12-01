"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface User {
    id: string
    email: string
    name: string
    avatar?: string
}

interface AuthContextType {
    user: User | null
    isLoading: boolean
    signIn: (email: string, password: string) => Promise<void>
    signUp: (email: string, password: string, name: string) => Promise<void>
    signOut: () => void
    isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    // Check for existing session on app load
    useEffect(() => {
        try {
            const savedUser = localStorage.getItem('carbongreen-user')
            if (savedUser) {
                try {
                    setUser(JSON.parse(savedUser))
                } catch (error) {
                    console.error('Failed to parse saved user:', error)
                    localStorage.removeItem('carbongreen-user')
                }
            }
        } catch (error) {
            console.error('localStorage access error:', error)
        } finally {
            setIsLoading(false)
        }
    }, [])

    const signIn = async (email: string, password: string) => {
        setIsLoading(true)
        try {
            if (!email.trim() || !password.trim()) {
                throw new Error('Email and password are required')
            }

            // Mock authentication - replace with real API call
            await new Promise(resolve => setTimeout(resolve, 1000))

            const newUser: User = {
                id: Date.now().toString(),
                email: email.trim(),
                name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
                avatar: undefined
            }

            setUser(newUser)
            try {
                localStorage.setItem('carbongreen-user', JSON.stringify(newUser))
            } catch (error) {
                console.error('localStorage set error:', error)
            }
        } catch (error) {
            setIsLoading(false)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const signUp = async (email: string, password: string, name: string) => {
        setIsLoading(true)
        try {
            if (!email.trim() || !password.trim() || !name.trim()) {
                throw new Error('All fields are required')
            }

            if (password.length < 6) {
                throw new Error('Password must be at least 6 characters')
            }

            // Mock authentication - replace with real API call
            await new Promise(resolve => setTimeout(resolve, 1000))

            const newUser: User = {
                id: Date.now().toString(),
                email: email.trim(),
                name: name.trim(),
                avatar: undefined
            }

            setUser(newUser)
            try {
                localStorage.setItem('carbongreen-user', JSON.stringify(newUser))
            } catch (error) {
                console.error('localStorage set error:', error)
            }
        } catch (error) {
            setIsLoading(false)
            throw error
        } finally {
            setIsLoading(false)
        }
    }

    const signOut = () => {
        setUser(null)
        try {
            localStorage.removeItem('carbongreen-user')
        } catch (error) {
            console.error('localStorage remove error:', error)
        }
    }

    const isAuthenticated = !!user

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            signIn,
            signUp,
            signOut,
            isAuthenticated
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
