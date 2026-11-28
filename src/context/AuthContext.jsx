import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { mockUsers } from '../lib/mockData';
import { ROLES } from '../utils/constants';

const AuthContext = createContext(null);

/**
 * AuthProvider — manages authentication state with Supabase Auth + mock fallback.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const supabaseConfigured = isSupabaseConfigured();

  // Helper: fetch profile from public.users table
  const fetchUserProfile = useCallback(async (authUser) => {
    if (!authUser) return null;
    try {
      // Primary lookup: match by auth.uid()
      let { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', authUser.id)
        .maybeSingle();

      // Fallback lookup by email if no row matched authUser.id
      if (!error && !data && authUser.email) {
        const emailRes = await supabase
          .from('users')
          .select('*')
          .ilike('email', authUser.email.trim())
          .maybeSingle();
        if (!emailRes.error && emailRes.data) {
          console.warn(
            '[Auth] Profile matched by email instead of auth.uid(). ' +
            'Syncing public.users.id to auth UID:', authUser.id
          );
          data = emailRes.data;

          // Auto-sync: update the public.users row id to match auth.uid()
          // so future logins resolve on the first query.
          const { error: syncError } = await supabase
            .from('users')
            .update({ id: authUser.id, updated_at: new Date().toISOString() })
            .eq('email', authUser.email.trim().toLowerCase());
          if (syncError) {
            console.warn('[Auth] Could not sync public.users.id:', syncError.message);
          }
        }
      }

      if (!error && data) {
        const resolvedRole = String(data.role || ROLES.USER).trim().toLowerCase();
        console.info('[Auth] Profile loaded from DB:', {
          id: data.id,
          email: data.email,
          role: resolvedRole,
        });
        return {
          ...data,
          role: resolvedRole,
        };
      }
      if (error) {
        console.error('Could not fetch user profile from public.users:', error.message);
      }

      // Fallback if table not ready or trigger not yet fired
      const fallbackRole = String(
        authUser.user_metadata?.role ||
        authUser.app_metadata?.role ||
        (authUser.email?.toLowerCase().includes('admin') ? ROLES.ADMIN : ROLES.USER)
      ).trim().toLowerCase();

      console.error('[Auth] public.users row not readable/found, using fallback role:', {
        userId: authUser.id,
        email: authUser.email,
        fallbackRole,
        dbError: error?.message || null,
      });

      return {
        id: authUser.id,
        email: authUser.email,
        full_name: authUser.user_metadata?.full_name || authUser.email?.split('@')[0] || 'User',
        role: fallbackRole,
        created_at: authUser.created_at,
      };
    } catch (err) {
      console.warn('fetchUserProfile exception:', err);
      return {
        id: authUser.id,
        email: authUser.email,
        full_name: authUser.user_metadata?.full_name || authUser.email?.split('@')[0] || 'User',
        role: ROLES.USER,
      };
    }
  }, []);

  // Listen to Supabase Auth state changes
  useEffect(() => {
    let mounted = true;

    async function initializeAuth() {
      // 1. Check if mock session was saved
      const savedMockUser = localStorage.getItem('skillpath_mock_user');
      if (savedMockUser) {
        try {
          const parsed = JSON.parse(savedMockUser);
          if (mounted) {
            setUser(parsed);
            setProfile(parsed);
            setLoading(false);
          }
          return;
        } catch {
          localStorage.removeItem('skillpath_mock_user');
        }
      }

      // 2. Check Supabase session if configured
      if (supabaseConfigured) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user && mounted) {
            setUser(session.user);
            const userProfile = await fetchUserProfile(session.user);
            if (mounted) setProfile(userProfile);
          }
        } catch (err) {
          console.warn('Supabase session fetch error:', err);
        }
      }

      if (mounted) setLoading(false);
    }

    initializeAuth();

    // Setup Supabase auth listener
    let authListener = null;
    if (supabaseConfigured) {
      const { data } = supabase.auth.onAuthStateChange((event, session) => {
        if (!mounted) return;
        if ((event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') && session?.user) {
          // Defer DB query outside the auth lock callback (supabase-js v2 best practice)
          setTimeout(async () => {
            if (!mounted) return;
            const userProfile = await fetchUserProfile(session.user);
            if (mounted) {
              localStorage.removeItem('skillpath_mock_user');
              setUser(session.user);
              setProfile(userProfile);
            }
          }, 0);
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setProfile(null);
          localStorage.removeItem('skillpath_mock_user');
        }
      });
      authListener = data?.subscription;
    }

    return () => {
      mounted = false;
      if (authListener) authListener.unsubscribe();
    };
  }, [supabaseConfigured, fetchUserProfile]);

  /**
   * Login with email and password.
   * Supports Supabase Auth + demo credentials fallback.
   */
  const login = useCallback(async (email, password) => {
    const trimmedEmail = email.trim().toLowerCase();

    // Check if user is logging into a predefined demo account
    const demoUser = mockUsers.find((u) => u.email.toLowerCase() === trimmedEmail);

    if (supabaseConfigured) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });

        if (error) {
          // If Supabase auth failed but user provided demo credentials, allow demo login
          if (demoUser) {
            setUser(demoUser);
            setProfile(demoUser);
            localStorage.setItem('skillpath_mock_user', JSON.stringify(demoUser));
            return demoUser;
          }
          throw error;
        }

        if (data.user) {
          const userProfile = await fetchUserProfile(data.user);
          localStorage.removeItem('skillpath_mock_user');
          setUser(data.user);
          setProfile(userProfile);
          return userProfile;
        }
      } catch (err) {
        if (demoUser) {
          setUser(demoUser);
          setProfile(demoUser);
          localStorage.setItem('skillpath_mock_user', JSON.stringify(demoUser));
          return demoUser;
        }
        throw new Error(err.message || 'Login failed');
      }
    }

    // Mock login fallback
    if (demoUser) {
      setUser(demoUser);
      setProfile(demoUser);
      localStorage.setItem('skillpath_mock_user', JSON.stringify(demoUser));
      return demoUser;
    }

    throw new Error('User not found. Use user1@example.com or admin@skillpath.local for demo.');
  }, [supabaseConfigured, fetchUserProfile]);

  /**
   * Register new account.
   * Role is ALWAYS 'user' — Admin accounts are created via SQL seed only.
   * After registration the user is NOT auto-logged-in; they must sign in manually.
   */
  const register = useCallback(async (fullName, email, password) => {
    const trimmedEmail = email.trim().toLowerCase();

    if (supabaseConfigured) {
      const { data, error } = await supabase.auth.signUp({
        email: trimmedEmail,
        password,
        options: {
          data: {
            full_name: fullName,
          },
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (data.user) {
        // If email confirmation is enabled on Supabase, session may be null
        if (!data.session) {
          return {
            needsConfirmation: true,
            email: trimmedEmail,
            message: 'Please check your email to confirm your account.',
          };
        }

        // Sign out immediately so user must login manually after registration
        try {
          await supabase.auth.signOut();
        } catch (e) {
          console.warn('Post-register sign out error:', e);
        }
        setUser(null);
        setProfile(null);
        localStorage.removeItem('skillpath_mock_user');

        return { registered: true, email: trimmedEmail };
      }
    }

    // Mock register — also do NOT auto-login
    const newUser = {
      id: `user-${Date.now()}`,
      full_name: fullName,
      email: trimmedEmail,
      role: ROLES.USER,
      created_at: new Date().toISOString(),
    };
    mockUsers.push(newUser);

    return { registered: true, email: trimmedEmail };
  }, [supabaseConfigured]);

  /**
   * Logout from session.
   */
  const logout = useCallback(async () => {
    if (supabaseConfigured) {
      try {
        await supabase.auth.signOut();
      } catch (e) {
        console.warn('Sign out error:', e);
      }
    }
    setUser(null);
    setProfile(null);
    localStorage.removeItem('skillpath_mock_user');
  }, [supabaseConfigured]);

  /**
   * Quick login helper for demo / testing.
   */
  const loginAsDemo = useCallback((role = ROLES.USER) => {
    const targetUser = mockUsers.find((u) => u.role === role) || mockUsers[0];
    setUser(targetUser);
    setProfile(targetUser);
    localStorage.setItem('skillpath_mock_user', JSON.stringify(targetUser));
    return targetUser;
  }, []);

  const isAdmin = String(profile?.role || '').trim().toLowerCase() === ROLES.ADMIN;
  const isAuthenticated = !!user;

  const value = {
    user,
    profile,
    loading,
    isAuthenticated,
    isAdmin,
    supabaseConfigured,
    login,
    register,
    logout,
    loginAsDemo,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

/**
 * Hook to access auth context.
 */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
