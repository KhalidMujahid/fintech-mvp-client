import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, CreditCard, ArrowDownToLine, CheckCircle2, Copy } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { useWallet } from '../context/WalletContext';

export function FundWalletPage() {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<'bank' | 'card'>('bank');
  const [step, setStep] = useState<'amount' | 'details' | 'processing' | 'success'>('amount');
  const { fund } = useWallet();
  const navigate = useNavigate();

  const handleFormatAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value) {
      setAmount(Number(value).toLocaleString('en-US'));
    } else {
      setAmount('');
    }
  };

  const handleContinue = () => {
    if (!amount) return;
    setStep('details');
  };

  const handleConfirm = async () => {
    setStep('processing');
    const amountNum = parseFloat(amount.replace(/,/g, ''));
    try {
      await fund(amountNum, method === 'bank' ? 'Bank Transfer' : 'Card Payment');
      setStep('success');
    } catch (error) {
      setStep('details');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (step === 'success') {
    return (
      <div className="max-w-md mx-auto mt-8">
        <Card className="text-center py-10">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Funding Successful</h2>
          <p className="text-slate-500 mb-8">Your wallet has been credited with ₦{amount}.</p>
          <Button fullWidth size="lg" onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Fund Wallet</h1>
        <p className="text-slate-500">Add money to your PayFlow account.</p>
      </div>

      <Card>
        {step === 'amount' && (
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium text-slate-700 mb-3 block">Select Funding Method</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setMethod('bank')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${method === 'bank' ? 'border-primary-600 bg-primary-50' : 'border-slate-200 hover:border-primary-200'}`}
                >
                  <Building2 className={`w-8 h-8 mb-2 ${method === 'bank' ? 'text-primary-600' : 'text-slate-400'}`} />
                  <span className={`font-medium ${method === 'bank' ? 'text-primary-700' : 'text-slate-600'}`}>Bank Transfer</span>
                </button>
                <button
                  onClick={() => setMethod('card')}
                  className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${method === 'card' ? 'border-primary-600 bg-primary-50' : 'border-slate-200 hover:border-primary-200'}`}
                >
                  <CreditCard className={`w-8 h-8 mb-2 ${method === 'card' ? 'text-primary-600' : 'text-slate-400'}`} />
                  <span className={`font-medium ${method === 'card' ? 'text-primary-700' : 'text-slate-600'}`}>Debit Card</span>
                </button>
              </div>
            </div>

            <Input
              label="Amount to Fund"
              placeholder="0.00"
              value={amount}
              onChange={handleFormatAmount}
              leftIcon={<span className="font-semibold text-slate-500">₦</span>}
            />

            <div className="grid grid-cols-4 gap-2">
              {['5000', '10000', '20000', '50000'].map((val) => (
                <button
                  key={val}
                  onClick={() => setAmount(Number(val).toLocaleString('en-US'))}
                  className="py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-primary-300 transition-colors"
                >
                  +{Number(val).toLocaleString('en-US')}
                </button>
              ))}
            </div>

            <Button fullWidth size="lg" onClick={handleContinue} disabled={!amount} leftIcon={<ArrowDownToLine className="w-4 h-4" />}>
              Continue
            </Button>
          </div>
        )}

        {step === 'details' && method === 'bank' && (
          <div className="space-y-6">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-800 text-sm">
              Transfer exactly <strong>₦{amount}</strong> to the account below. Your wallet will be credited automatically.
            </div>

            <div className="bg-slate-50 rounded-xl p-6 space-y-4">
              <div>
                <p className="text-sm text-slate-500 mb-1">Bank Name</p>
                <p className="font-semibold text-slate-900">PayFlow Microfinance Bank</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Account Name</p>
                <p className="font-semibold text-slate-900">User - PayFlow</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Account Number</p>
                <div className="flex items-center justify-between bg-white border border-slate-200 rounded-lg p-3">
                  <span className="font-mono text-lg font-bold tracking-wider text-primary-700">9012345678</span>
                  <button onClick={() => copyToClipboard('9012345678')} className="text-slate-400 hover:text-primary-600 transition-colors">
                    <Copy className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" fullWidth onClick={() => setStep('amount')}>Back</Button>
              <Button fullWidth onClick={handleConfirm}>I've sent the money</Button>
            </div>
          </div>
        )}

        {step === 'details' && method === 'card' && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <p className="text-slate-500 mb-1">You are funding</p>
              <h3 className="text-4xl font-bold text-slate-900">₦{amount}</h3>
            </div>

            <div className="space-y-4">
              <Input label="Card Number" placeholder="0000 0000 0000 0000" />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Expiry Date" placeholder="MM/YY" />
                <Input label="CVV" placeholder="123" type="password" maxLength={3} />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" fullWidth onClick={() => setStep('amount')}>Back</Button>
              <Button fullWidth onClick={handleConfirm}>Pay ₦{amount}</Button>
            </div>
          </div>
        )}

        {step === 'processing' && (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mx-auto"></div>
            <h3 className="text-xl font-semibold text-slate-900">Processing Payment...</h3>
            <p className="text-slate-500">Please don't close this page.</p>
          </div>
        )}
      </Card>
    </div>
  );
}