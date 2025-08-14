import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

interface UserProfile {
  id: string;
  full_name: string | null;
  phone: string | null;
  patient_id: string | null;
  date_of_birth: string | null;
  blood_group: string | null;
  allergies: string[] | null;
  medical_conditions: string[] | null;
  emergency_contact: string | null;
  emergency_phone: string | null;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: UserProfile | null;
  loading: boolean;
  signIn: (emailOrPhone: string, password: string) => Promise<{ error: any }>;
  signInWithPhone: (phone: string, password: string) => Promise<{ error: any }>;
  signUp: (email: string, password: string, fullName: string, phone?: string) => Promise<{ error: any }>;
  signUpWithPhone: (phone: string, password: string, fullName: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ error: any }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Generate a random 5-digit patient ID
const generatePatientId = (): string => {
  return Math.floor(10000 + Math.random() * 90000).toString();
};

// Check if string is email or phone
const isEmail = (input: string): boolean => {
  return input.includes('@') && input.includes('.');
};

const isPhone = (input: string): boolean => {
  return /^[\+]?[1-9][\d]{0,15}$/.test(input.replace(/[\s\-\(\)]/g, ''));
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch user profile from database
  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching profile:', error);
        return;
      }

      if (data) {
        setProfile(data);
      }
    } catch (error) {
      console.error('Error in fetchProfile:', error);
    }
  };

  // Create profile after user signup
  const createProfile = async (userId: string, userData: { 
    full_name: string; 
    phone?: string; 
    email?: string; 
  }) => {
    try {
      const patientId = generatePatientId();
      
      const { error } = await supabase
        .from('profiles')
        .insert([{
          user_id: userId,
          full_name: userData.full_name,
          phone: userData.phone || null,
          patient_id: patientId,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }]);

      if (error) {
        console.error('Error creating profile:', error);
      } else {
        // Fetch the created profile
        await fetchProfile(userId);
      }
    } catch (error) {
      console.error('Error in createProfile:', error);
    }
  };

  useEffect(() => {
    // Set up auth state listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (session?.user) {
          await fetchProfile(session.user.id);
        } else {
          setProfile(null);
        }
        
        setLoading(false);
      }
    );

    // Check for existing session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      
      if (session?.user) {
        await fetchProfile(session.user.id);
      }
      
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (emailOrPhone: string, password: string) => {
    try {
      let email = emailOrPhone;
      
      // If it's a phone number, find the associated email
      if (isPhone(emailOrPhone)) {
        const { data: profileData, error: profileError } = await supabase
          .from('profiles')
          .select('user_id')
          .eq('phone', emailOrPhone)
          .single();

        if (profileError || !profileData) {
          return { error: { message: 'No account found with this phone number' } };
        }

        // Get user email from auth.users (this would need to be done on the backend)
        // For now, we'll use a phone-based email format
        email = `${emailOrPhone.replace(/\D/g, '')}@phone.local`;
      }

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      
      return { error };
    } catch (error) {
      return { error };
    }
  };

  const signInWithPhone = async (phone: string, password: string) => {
    return signIn(phone, password);
  };

  const signUp = async (email: string, password: string, fullName: string, phone?: string) => {
    try {
      const redirectUrl = `${window.location.origin}/`;
      
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            full_name: fullName,
            phone: phone
          }
        }
      });

      if (!error && data.user) {
        // Create profile with patient ID
        await createProfile(data.user.id, { 
          full_name: fullName, 
          phone,
          email 
        });
      }

      return { error };
    } catch (error) {
      return { error };
    }
  };

  const signUpWithPhone = async (phone: string, password: string, fullName: string) => {
    try {
      // Create a phone-based email for auth
      const phoneEmail = `${phone.replace(/\D/g, '')}@phone.local`;
      
      const { data, error } = await supabase.auth.signUp({
        email: phoneEmail,
        password,
        options: {
          data: {
            full_name: fullName,
            phone: phone,
            auth_type: 'phone'
          }
        }
      });

      if (!error && data.user) {
        // Create profile with patient ID
        await createProfile(data.user.id, { 
          full_name: fullName, 
          phone 
        });
      }

      return { error };
    } catch (error) {
      return { error };
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setProfile(null);
  };

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return { error: { message: 'No user logged in' } };

    try {
      const { error } = await supabase
        .from('profiles')
        .update({
          ...updates,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', user.id);

      if (!error) {
        // Refresh profile data
        await fetchProfile(user.id);
      }

      return { error };
    } catch (error) {
      return { error };
    }
  };

  const value = {
    user,
    session,
    profile,
    loading,
    signIn,
    signInWithPhone,
    signUp,
    signUpWithPhone,
    signOut,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
