import React, { createContext, useState, useContext, useEffect } from "react";
import { login, getCurrentUser, signUp, logout, getCurrentSession } from "../backend/authService";
import { localStorageService } from "../services/localStorage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      console.log('Checking for existing user...');
      
      // Check local storage first
      const localUser = await localStorageService.getUserData();
      if (localUser) {
        console.log('Found user in local storage:', localUser.name);
        setUser(localUser);
        setLoading(false);
        return;
      }

      // Check if there's an active session in Appwrite
      const session = await getCurrentSession();
      if (session) {
        console.log('Found active session, fetching user data...');
        const userData = await getCurrentUser();
        if (userData) {
          console.log('User data fetched from Appwrite:', userData.name);
          await localStorageService.saveUserData(userData);
          setUser(userData);
        }
      }
    } catch (error) {
      console.error('Check user error:', error);
    } finally {
      setLoading(false);
    }
  };

  const loginUser = async (phone, password) => {
    try {
      setLoading(true);
      console.log('Logging in user...');
      
      // Login with Appwrite
      await login(phone, password);
      
      // Get user data
      const userData = await getCurrentUser();
      
      if (!userData) {
        throw new Error("Login failed - no user data returned");
      }
      
      console.log('Login successful, user:', userData.name);
      
      // Save to local storage
      await localStorageService.saveUserData(userData);
      setUser(userData);
      
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      let errorMessage = "Login failed. Please check your credentials.";
      
      if (error.message.includes('Invalid credentials')) {
        errorMessage = "Invalid phone number or password.";
      } else if (error.message.includes('User not found')) {
        errorMessage = "No account found with this phone number.";
      } else if (error.message.includes('Project is archived')) {
        errorMessage = "Server maintenance. Please try again later.";
      }
      
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const signupUser = async (phone, password, name) => {
    try {
      setLoading(true);
      console.log('Starting user registration...');
      
      // Validate inputs
      if (!name || name.length < 2) {
        return { success: false, error: "Name must be at least 2 characters" };
      }
      
      if (!phone || phone.length < 10) {
        return { success: false, error: "Please enter a valid phone number" };
      }
      
      if (!password || password.length < 8) {
        return { success: false, error: "Password must be at least 8 characters" };
      }

      // Register with Appwrite
      await signUp(phone, password, name);
      console.log('Registration successful, now auto-logging in...');
      
      // Auto login after registration
      await login(phone, password);
      
      // Get user data
      const userData = await getCurrentUser();
      
      if (!userData) {
        throw new Error("Auto-login failed after registration");
      }
      
      console.log('Auto-login successful, user:', userData.name);
      
      // Save to local storage
      await localStorageService.saveUserData(userData);
      setUser(userData);
      
      return { success: true };
    } catch (error) {
      console.error('Signup error:', error);
      let errorMessage = "Registration failed. Please try again.";
      
      if (error.message.includes('already exists') || error.code === 409) {
        errorMessage = "Phone number already registered. Please login instead.";
      } else if (error.message.includes('password')) {
        errorMessage = "Password must be at least 8 characters long.";
      } else if (error.message.includes('Project is archived')) {
        errorMessage = "Server maintenance. Please try again later.";
      } else if (error.message.includes('Invalid email')) {
        errorMessage = "Please enter a valid phone number.";
      }
      
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const logoutUser = async () => {
    try {
      setLoading(true);
      await logout();
      await localStorageService.clearAllData();
      setUser(null);
      console.log('User logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login: loginUser,
        signup: signupUser,
        logout: logoutUser,
        checkUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);