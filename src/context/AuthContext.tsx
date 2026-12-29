import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User, signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

interface AuthContextType {
  user: User | null;
  profile: any | null;
  loading: boolean;
  signIn: () => Promise<void>;
  loginWithCredentials: (username: string, pass: string) => Promise<boolean>;
  logOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Test connection once
    const testConn = async () => {
      try {
        await getDoc(doc(db, '_internal_', 'health'));
      } catch (e) {
        console.warn("Initial connection test failed, might be rule-based or network:", e);
      }
    };
    testConn();

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      console.log("Auth state changed:", user ? `UID: ${user.uid}` : "Logged out");
      
      if (user) {
        setUser(user);
        try {
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);
          let currentProfile;
          
          if (docSnap.exists()) {
            currentProfile = docSnap.data();
            // Force admin role for the owner email if not already set
            if (user.email === 'carloscrcuzme11@gmail.com' && currentProfile.role !== 'admin') {
              currentProfile.role = 'admin';
              await setDoc(docRef, currentProfile, { merge: true });
            }
          } else {
            console.log("Creating new user profile...");
            // Create initial profile
            currentProfile = {
              uid: user.uid,
              email: user.email || '',
              displayName: user.displayName || user.email?.split('@')[0] || 'Usuario',
              role: user.email === 'carloscrcuzme11@gmail.com' ? 'admin' : 'customer',
              createdAt: new Date().toISOString(),
            };
            await setDoc(docRef, currentProfile);
            console.log("Profile created successfully");
          }
          setProfile(currentProfile);
        } catch (error) {
          console.error("Firestore Error in AuthContext:", error);
          // Set basic profile for UI stability even on fetch failure
          setProfile({
            uid: user.uid,
            email: user.email,
            displayName: user.displayName || 'Usuario',
            role: user.email === 'carloscrcuzme11@gmail.com' ? 'admin' : 'customer',
          });
        }
      } else {
        const isMockActive = localStorage.getItem('agro_mock_session');
        if (isMockActive === 'true') {
          setLoading(false);
          return;
        }
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    }, (error) => {
      console.error("Auth observer error:", error);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const signIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      // Clear mock session if signing in with Google
      localStorage.removeItem('agro_mock_session');
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Error signing in with Google:", error);
      alert("Error al iniciar sesión con Google. Por favor intenta de nuevo.");
    }
  };

  const loginWithCredentials = async (username: string, pass: string) => {
    if (username === 'CC' && pass === 'Flex') {
      localStorage.setItem('agro_mock_session', 'true');
      const mockUser = {
        uid: 'admin-cc-flex',
        email: 'admin@agroriobamba.com',
        displayName: 'Administrador CC',
        photoURL: null,
      
      } as any;
      setUser(mockUser);
      setProfile({
        uid: 'admin-cc-flex',
        email: 'admin@agroriobamba.com',
        displayName: 'Administrador CC',
        role: 'admin',
        createdAt: new Date().toISOString(),
      });
      return true;
    }
    return false;
  };

  const logOut = async () => {
    localStorage.removeItem('agro_mock_session');
    await signOut(auth);
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signIn, loginWithCredentials, logOut }}>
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
