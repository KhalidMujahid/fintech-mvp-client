import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { api } from '../services/api';
import type { User, Wallet } from '../types';

interface AuthContextType {
  user: User | null;
  wallet: Wallet | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, phone: string, password: string) => Promise<void>;
  logout: () => void;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = async () => {
    try {
      const data = await api.getProfile();
      setUser({
        id: data.user.id,
        fullName: data.user.fullName,
        email: data.user.email,
        phone: data.user.phone,
        isVerified: data.user.isVerified,
        role: data.user.role,
        createdAt: data.user.createdAt,
      });
      if (data.wallet) {
        setWallet({
          id: data.wallet.id,
          balance: data.wallet.balance,
          currency: data.wallet.currency,
          status: data.wallet.status,
        });
      }
    } catch {
      setUser(null);
      setWallet(null);
      api.logout();
    }
  };

  useEffect(() => {
    const token = api.getToken();
    if (token) {
      refreshProfile().finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const data = await api.login(email, password);
    setUser({
      id: data.user.id,
      fullName: data.user.fullName,
      email: data.user.email,
      phone: data.user.phone,
      isVerified: data.user.isVerified,
      role: data.user.role,
      createdAt: data.user.createdAt,
    });
    if (data.wallet) {
      setWallet({
        id: data.wallet.id,
        balance: data.wallet.balance,
        currency: data.wallet.currency,
        status: data.wallet.status,
      });
    }
  };

  const register = async (fullName: string, email: string, phone: string, password: string) => {
    const data = await api.register(fullName, email, phone, password);
    setUser({
      id: data.user.id,
      fullName: data.user.fullName,
      email: data.user.email,
      phone: data.user.phone,
      isVerified: data.user.isVerified,
      role: data.user.role,
      createdAt: data.user.createdAt,
    });
    if (data.wallet) {
      setWallet({
        id: data.wallet.id,
        balance: data.wallet.balance,
        currency: data.wallet.currency,
        status: data.wallet.status,
      });
    }
  };

  const logout = () => {
    api.logout();
    setUser(null);
    setWallet(null);
  };

  return (
    <AuthContext.Provider value={{ user, wallet, loading, login, register, logout, refreshProfile }}>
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
