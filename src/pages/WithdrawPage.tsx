import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpFromLine, Building2, Plus, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { useWallet } from '../context/WalletContext';

const savedAccounts = [
  { id: 'acc_1', bank: 'Guaranty Trust Bank', number: '012***7890', name: 'User' },
  { id: 'acc_2', bank: 'Zenith Bank', number: '201***4567', name: 'User' }
];

export function WithdrawPage() {
  const [step, setStep] = useState<'form' | 'confirm' | 'success'>('form');
  const [amount, setAmount] = useState('');
  const [selectedAccount, setSelectedAccount] = useState(savedAccounts[0].id);
  const [isLoading, setIsLoading] = useState(false);
  const { balance, withdraw } = useWallet();
  const navigate = useNavigate();

  const amountNum = parseFloat(amount.replace(/,/g, '')) || 0;
  const isInsufficient = amountNum > balance;

  const handleFormatAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value) {
      setAmount(Number(value).toLocaleString('en-US'));
    } else {
      setAmount('');
    }
  };

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isInsufficient) return;
    setStep('confirm');
  };

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      await withdraw(amountNum, selectedAccount);
      setStep('success');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const account = savedAccounts.find((a) => a.id === selectedAccount);

  if (step === 'success') {
    return (
      <div className="max-w-md mx-auto mt-8">
        <Card className="text-center py-10">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Withdrawal Initiated</h2>
          <p className="text-slate-500 mb-8">Your funds are on the way to your bank account. It usually takes a few minutes.</p>
          <Button fullWidth size="lg" onClick={() => navigate('/dashboard')}>Done</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Withdraw Funds</h1>
        <p className="text-slate-500">Send money from your wallet to your bank account.</p>
      </div>

      <Card>
        <div className="bg-primary-50 rounded-xl p-4 mb-6 flex justify-between items-center border border-primary-100">
          <span className="text-primary-700 font-medium">Available Balance</span>
          <span className="text-xl font-bold text-primary-700">
            ₦{balance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
          </span>
        </div>

        <form onSubmit={handleReview} className="space-y-6">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-3 block">Select Destination Account</label>
            <div className="space-y-3">
              {savedAccounts.map((acc) => (
                <div
                  key={acc.id}
                  onClick={() => setSelectedAccount(acc.id)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-4 ${selectedAccount === acc.id ? 'border-primary-600 bg-primary-50' : 'border-slate-200 hover:border-primary-200'}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${selectedAccount === acc.id ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{acc.bank}</p>
                    <p className="text-sm text-slate-500">{acc.number} • {acc.name}</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedAccount === acc.id ? 'border-primary-600' : 'border-slate-300'}`}>
                    {selectedAccount === acc.id && <div className="w-2.5 h-2.5 bg-primary-600 rounded-full" />}
                  </div>
                </div>
              ))}
              <button type="button" className="w-full p-4 rounded-xl border-2 border-dashed border-slate-300 text-slate-600 hover:border-primary-300 hover:text-primary-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 font-medium">
                <Plus className="w-5 h-5" />
                Add New Bank Account
              </button>
            </div>
          </div>

          <Input
            label="Amount to Withdraw"
            placeholder="0.00"
            value={amount}
            onChange={handleFormatAmount}
            leftIcon={<span className="font-semibold text-slate-500">₦</span>}
            error={isInsufficient ? 'Insufficient funds' : undefined}
            required
          />

          <Button type="submit" fullWidth size="lg" disabled={!amount || isInsufficient} leftIcon={<ArrowUpFromLine className="w-4 h-4" />}>
            Continue
          </Button>
        </form>
      </Card>

      <Modal isOpen={step === 'confirm'} onClose={() => setStep('form')} title="Confirm Withdrawal">
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-slate-500 mb-1">You are withdrawing</p>
            <h3 className="text-4xl font-bold text-slate-900">₦{amount}</h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-500">To Bank</span>
              <span className="font-medium text-slate-900">{account?.bank}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Account</span>
              <span className="font-medium text-slate-900">{account?.number}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Fee</span>
              <span className="font-medium text-slate-900">₦50.00</span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-3 mt-3">
              <span className="font-medium text-slate-900">Total Debit</span>
              <span className="font-bold text-slate-900">₦{(amountNum + 50).toLocaleString('en-US')}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" fullWidth onClick={() => setStep('form')} disabled={isLoading}>Cancel</Button>
            <Button fullWidth onClick={handleConfirm} isLoading={isLoading}>Confirm Withdrawal</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}