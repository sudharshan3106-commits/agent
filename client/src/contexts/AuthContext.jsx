import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabase';
import { fetchFullUserProfile } from '../services/profileService';
import { DEMO_USER_PROFILE } from '../utils/demoData';

const AuthContext = createContext(null);

const LOCAL_SESSION_KEY = 'ai_skill_twin_local_session';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Load profile helper
  const refreshProfile = useCallback(async (targetUserId, targetEmail, targetName) => {
    const uId = targetUserId || user?.id || 'demo-student-id-001';
    const email = targetEmail || user?.email || DEMO_USER_PROFILE.email;
    const name = targetName || user?.user_metadata?.full_name || DEMO_USER_PROFILE.name;

    try {
      const res = await fetchFullUserProfile(uId, email, name);
      if (res.success && res.data) {
        setProfileData(res.data);
      }
    } catch (err) {
      console.error('Failed to load profile data:', err);
    }
  }, [user]);

  // Initial Auth Session Detection & Listener
  useEffect(() => {
    let mounted = true;

    async function initializeAuth() {
      if (isSupabaseConfigured && supabase) {
        try {
          const { data: { session: initialSession }, error } = await supabase.auth.getSession();
          if (error) throw error;

          if (mounted) {
            if (initialSession?.user) {
              setSession(initialSession);
              setUser(initialSession.user);
              await refreshProfile(initialSession.user.id, initialSession.user.email, initialSession.user.user_metadata?.full_name);
            } else {
              // Check local session
              const saved = localStorage.getItem(LOCAL_SESSION_KEY);
              if (saved) {
                const parsed = JSON.parse(saved);
                setUser(parsed.user);
                setSession(parsed.session);
                await refreshProfile(parsed.user.id, parsed.user.email, parsed.user.user_metadata?.full_name);
              }
            }
          }
        } catch (err) {
          console.warn('Supabase auth session check failed:', err.message);
        }
      } else {
        // Local Sandbox Mode: Load cached session if available or default demo
        const saved = localStorage.getItem(LOCAL_SESSION_KEY);
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            setUser(parsed.user);
            setSession(parsed.session);
            await refreshProfile(parsed.user.id, parsed.user.email, parsed.user.user_metadata?.full_name);
          } catch {
            localStorage.removeItem(LOCAL_SESSION_KEY);
          }
        } else {
          // Initialize with default demo student
          const demoUser = {
            id: 'demo-student-id-001',
            email: DEMO_USER_PROFILE.email,
            user_metadata: {
              full_name: DEMO_USER_PROFILE.name,
            },
            role: 'authenticated',
            isDemo: true,
          };
          const demoSession = { access_token: 'demo-token-123', user: demoUser };
          setUser(demoUser);
          setSession(demoSession);
          localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify({ user: demoUser, session: demoSession }));
          await refreshProfile(demoUser.id, demoUser.email, demoUser.user_metadata.full_name);
        }
      }

      if (mounted) setLoading(false);
    }

    initializeAuth();

    // Supabase Auth State Change Listener
    let subscription = null;
    if (isSupabaseConfigured && supabase) {
      const { data } = supabase.auth.onAuthStateChange(async (event, newSession) => {
        if (!mounted) return;
        setSession(newSession);
        setUser(newSession?.user || null);

        if (newSession?.user) {
          await refreshProfile(newSession.user.id, newSession.user.email, newSession.user.user_metadata?.full_name);
        } else {
          setProfileData(null);
          localStorage.removeItem(LOCAL_SESSION_KEY);
        }
      });
      subscription = data?.subscription;
    }

    return () => {
      mounted = false;
      if (subscription) subscription.unsubscribe();
    };
  }, [refreshProfile]);

  /**
   * User Registration
   */
  const signUp = async ({ fullName, email, password, confirmPassword }) => {
    setAuthError(null);

    // Validation
    if (!fullName || !fullName.trim()) throw new Error('Full name is required.');
    if (!email || !email.includes('@')) throw new Error('A valid email address is required.');
    if (!password || password.length < 6) throw new Error('Password must be at least 6 characters long.');
    if (password !== confirmPassword) throw new Error('Passwords do not match.');

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName.trim(),
          },
        },
      });

      if (error) {
        setAuthError(error.message);
        throw error;
      }

      if (data.user) {
        setUser(data.user);
        setSession(data.session);

        // Ensure profile record exists
        await supabase.from('profiles').upsert({
          user_id: data.user.id,
          full_name: fullName.trim(),
          email: email.trim(),
          profile_completion: 15,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }, { onConflict: 'user_id' });

        await refreshProfile(data.user.id, data.user.email, fullName);
      }
      return data;
    } else {
      // Local Sandbox registration
      const newUserId = `user-${Date.now()}`;
      const newUser = {
        id: newUserId,
        email: email.trim(),
        user_metadata: { full_name: fullName.trim() },
        role: 'authenticated',
        isLocal: true,
      };
      const newSession = { access_token: `mock-token-${Date.now()}`, user: newUser };

      setUser(newUser);
      setSession(newSession);
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify({ user: newUser, session: newSession }));
      await refreshProfile(newUserId, email, fullName);
      return { user: newUser, session: newSession };
    }
  };

  /**
   * User Sign In
   */
  const signIn = async ({ email, password }) => {
    setAuthError(null);

    if (!email || !email.includes('@')) throw new Error('Please enter a valid email address.');
    if (!password) throw new Error('Please enter your password.');

    if (isSupabaseConfigured && supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setAuthError(error.message);
        throw error;
      }

      if (data.user) {
        setUser(data.user);
        setSession(data.session);
        await refreshProfile(data.user.id, data.user.email, data.user.user_metadata?.full_name);
      }
      return data;
    } else {
      // Local Sandbox login
      const userId = `user-${email.replace(/[^a-zA-Z0-9]/g, '_')}`;
      const localUser = {
        id: userId,
        email: email.trim(),
        user_metadata: {
          full_name: email.split('@')[0].replace('.', ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
        },
        role: 'authenticated',
        isLocal: true,
      };
      const localSession = { access_token: `mock-token-${Date.now()}`, user: localUser };

      setUser(localUser);
      setSession(localSession);
      localStorage.setItem(LOCAL_SESSION_KEY, JSON.stringify({ user: localUser, session: localSession }));
      await refreshProfile(userId, email, localUser.user_metadata.full_name);
      return { user: localUser, session: localSession };
    }
  };

  /**
   * User Sign Out
   */
  const signOut = async () => {
    setAuthError(null);
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.warn('Sign out error:', err);
      }
    }
    setUser(null);
    setSession(null);
    setProfileData(null);
    localStorage.removeItem(LOCAL_SESSION_KEY);
  };

  /**
   * Password Reset Email
   */
  const resetPassword = async (email) => {
    setAuthError(null);
    if (!email || !email.includes('@')) throw new Error('Please enter a valid email address.');

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      return true;
    } else {
      // Local sandbox simulation
      return true;
    }
  };

  /**
   * Update Password
   */
  const updatePassword = async (newPassword) => {
    setAuthError(null);
    if (!newPassword || newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters long.');
    }

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      return true;
    } else {
      return true;
    }
  };

  const value = {
    user,
    session,
    profileData,
    loading,
    authError,
    isAuthenticated: Boolean(user),
    isSupabaseConfigured,
    signUp,
    signIn,
    signOut,
    resetPassword,
    updatePassword,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export default AuthContext;
