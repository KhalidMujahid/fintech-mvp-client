const API_BASE_URL = 'https://fintech-mvp-api-87ge.onrender.com/api';

class ApiService {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  getToken(): string | null {
    if (!this.token) {
      this.token = localStorage.getItem('token');
    }
    return this.token;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = this.getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Request failed');
    }

    return result.data as T;
  }

  async register(fullName: string, email: string, phone: string, password: string) {
    const result = await this.request<{ user: any; wallet: any; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ fullName, email, phone, password }),
    });
    this.setToken(result.token);
    return result;
  }

  async login(email: string, password: string) {
    const result = await this.request<{ user: any; wallet: any; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setToken(result.token);
    return result;
  }

  async logout() {
    this.setToken(null);
  }

  async getProfile() {
    return this.request<{ user: any; wallet: any }>('/auth/profile');
  }

  async getBalance() {
    return this.request<{ id: string; balance: number; currency: string; status: string }>('/wallet/balance');
  }

  async getHistory(params?: { type?: string; status?: string; limit?: number; offset?: number }) {
    const query = new URLSearchParams(params as Record<string, string>).toString();
    return this.request<any[]>(`/wallet/history${query ? `?${query}` : ''}`);
  }

  async fundWallet(amount: number) {
    return this.request<{ transaction: any; wallet: any }>('/wallet/fund', {
      method: 'POST',
      body: JSON.stringify({ amount }),
    });
  }

  async withdraw(bankName: string, accountNumber: string, accountName: string, amount: number) {
    return this.request<{ withdrawal: any; wallet: any }>('/wallet/withdraw', {
      method: 'POST',
      body: JSON.stringify({ bankName, accountNumber, accountName, amount }),
    });
  }

  async sendTransfer(recipientId: string, amount: number, narration?: string) {
    return this.request<{ transaction: any; senderWallet: any }>('/transfers/send', {
      method: 'POST',
      body: JSON.stringify({ recipientId, amount, narration }),
    });
  }

  async getTransaction(id: string) {
    return this.request<any>(`/transfers/${id}`);
  }

  async createMerchant(businessName: string) {
    return this.request<any>('/merchant/register', {
      method: 'POST',
      body: JSON.stringify({ businessName }),
    });
  }

  async getMerchant() {
    return this.request<any>('/merchant/profile');
  }

  async createPaymentLink(amount: number, description?: string) {
    return this.request<any>('/merchant/payment-link', {
      method: 'POST',
      body: JSON.stringify({ amount, description }),
    });
  }

  async getPaymentLinks() {
    return this.request<any[]>('/merchant/payment-links');
  }

  async getMerchantTransactions() {
    return this.request<any[]>('/merchant/transactions');
  }

  async payPaymentLink(reference: string) {
    return this.request<any>(`/merchant/pay/${reference}`, {
      method: 'POST',
    });
  }

  async getUserByEmailOrPhone(identifier: string) {
    return this.request<{ id: string; fullName: string }>('/users/lookup', {
      method: 'POST',
      body: JSON.stringify({ identifier }),
    });
  }

  async forgotPassword(email: string) {
    return this.request<{ message: string }>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async resetPassword(token: string, password: string) {
    return this.request<{ message: string }>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, password }),
    });
  }
}

export const api = new ApiService();
