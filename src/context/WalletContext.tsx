import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { api } from '../services/api';

interface WalletContextType {
  balance: number;
  walletId: string;
  transactions: Transaction[];
  loading: boolean;
  fund: (amount: number, method: string) => Promise<void>;
  withdraw: (amount: number, accountId: string) => Promise<void>;
  transfer: (amount: number, recipient: string, narration?: string) => Promise<TransferReceipt>;
  refreshWallet: () => Promise<void>;
}

interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  direction: 'credit' | 'debit';
  amount: number;
  description: string;
  reference: string;
  date: string;
  status: string;
}

interface TransferReceipt {
  reference: string;
  amount: number;
  recipient: string;
  date: string;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [balance, setBalance] = useState(0);
  const [walletId, setWalletId] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshWallet = async () => {
    try {
      const wallet = await api.getBalance();
      setBalance(wallet.balance);
      setWalletId(wallet.id);

      const history = await api.getHistory({ limit: 50 });
      const formattedTxs: Transaction[] = history.map((tx: any) => ({
        id: tx.id,
        type: tx.sender_wallet_id ? 'debit' : 'credit',
        direction: tx.sender_wallet_id ? 'debit' : 'credit',
        amount: tx.amount,
        description: tx.narration || tx.transaction_type,
        reference: tx.reference,
        date: tx.created_at,
        status: tx.status,
      }));
      setTransactions(formattedTxs);
    } catch (err) {
      console.error('Failed to refresh wallet:', err);
    }
  };

  useEffect(() => {
    refreshWallet().finally(() => setLoading(false));
  }, []);

  const fund = async (amount: number, _method: string) => {
    await api.fundWallet(amount);
    await refreshWallet();
  };

  const withdraw = async (amount: number, accountId: string) => {
    const accounts: Record<string, { bankName: string; accountNumber: string; accountName: string }> = {
      acc_1: { bankName: 'Guaranty Trust Bank', accountNumber: '0123456789', accountName: 'User' },
      acc_2: { bankName: 'Zenith Bank', accountNumber: '0987654321', accountName: 'User' },
    };
    const account = accounts[accountId] || accounts['acc_1'];
    await api.withdraw(account.bankName, account.accountNumber, account.accountName, amount);
    await refreshWallet();
  };

  const transfer = async (amount: number, recipient: string, narration?: string): Promise<TransferReceipt> => {
    const recipientData = await api.getUserByEmailOrPhone(recipient);
    const result = await api.sendTransfer(recipientData.id, amount, narration);
    await refreshWallet();
    return {
      reference: result.transaction.reference,
      amount: result.transaction.amount,
      recipient: recipientData.fullName,
      date: new Date().toISOString(),
    };
  };

  return (
    <WalletContext.Provider value={{ balance, walletId, transactions, loading, fund, withdraw, transfer, refreshWallet }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}