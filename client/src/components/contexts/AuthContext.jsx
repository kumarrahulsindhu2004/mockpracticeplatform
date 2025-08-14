"use client"

import { createContext, useContext, useState, useEffect } from "react"

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check for existing auth on component mount
  useEffect(() => {
    const checkAuthStatus = () => {
      try {
        const storedUser = localStorage.getItem("user")
        const storedToken = localStorage.getItem("authToken")

        if (storedUser && storedToken) {
          setUser(JSON.parse(storedUser))
          setIsLoggedIn(true)
        }
      } catch (error) {
        console.error("Error checking auth status:", error)
        // Clear invalid data
        localStorage.removeItem("user")
        localStorage.removeItem("authToken")
      } finally {
        setLoading(false)
      }
    }

    checkAuthStatus()
  }, [])

  const login = async (email, password) => {
    try {
      setLoading(true)

      // Simulate API call - replace with actual authentication
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock user data - replace with actual API response
      const userData = {
        id: Date.now(),
        email: email,
        name: email.split("@")[0], // Extract name from email for demo
        joinedDate: new Date().toISOString(),
      }

      // Mock token - replace with actual token from API
      const authToken = `mock_token_${Date.now()}`

      // Store in localStorage
      localStorage.setItem("user", JSON.stringify(userData))
      localStorage.setItem("authToken", authToken)

      // Update state
      setUser(userData)
      setIsLoggedIn(true)

      return { success: true, user: userData }
    } catch (error) {
      console.error("Login error:", error)
      return { success: false, error: "Login failed. Please try again." }
    } finally {
      setLoading(false)
    }
  }

  const signup = async (fullName, email, password) => {
    try {
      setLoading(true)

      // Simulate API call - replace with actual registration
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock user data - replace with actual API response
      const userData = {
        id: Date.now(),
        email: email,
        name: fullName,
        joinedDate: new Date().toISOString(),
      }

      // Mock token - replace with actual token from API
      const authToken = `mock_token_${Date.now()}`

      // Store in localStorage
      localStorage.setItem("user", JSON.stringify(userData))
      localStorage.setItem("authToken", authToken)

      // Update state
      setUser(userData)
      setIsLoggedIn(true)

      return { success: true, user: userData }
    } catch (error) {
      console.error("Signup error:", error)
      return { success: false, error: "Signup failed. Please try again." }
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    try {
      // Clear localStorage
      localStorage.removeItem("user")
      localStorage.removeItem("authToken")

      // Clear state
      setUser(null)
      setIsLoggedIn(false)

      return { success: true }
    } catch (error) {
      console.error("Logout error:", error)
      return { success: false, error: "Logout failed" }
    }
  }

  const value = {
    isLoggedIn,
    user,
    loading,
    login,
    signup,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthContext
