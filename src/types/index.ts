export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  isVerified: boolean;
  role: string;
  createdAt: string;
}

export interface Wallet {
  id: string;
  balance: number;
  currency: string;
  status: string;
}

export interface Transaction {
  id: string;
  sender_wallet_id: string | null;
  receiver_wallet_id: string | null;
  amount: number;
  transaction_type: string;
  status: string;
  reference: string;
  narration: string | null;
  created_at: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: User;
    wallet: Wallet;
    token: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  errors?: { field: string; message: string }[];
}

export interface Merchant {
  id: string;
  business_name: string;
  owner_id: string;
  wallet_id: string;
  status: string;
  created_at: string;
}

export interface PaymentLink {
  id: string;
  reference: string;
  amount: number;
  description: string | null;
  status: string;
  expires_at: string;
  created_at: string;
}
