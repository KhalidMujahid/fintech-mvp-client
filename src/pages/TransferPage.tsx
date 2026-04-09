import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SendHorizontal, User, FileText, CheckCircle2 } from 'lucide-react';
import { Card } from '../components/common/Card';
import { Input } from '../components/common/Input';
import { Button } from '../components/common/Button';
import { Modal } from '../components/common/Modal';
import { useWallet } from '../context/WalletContext';

export function TransferPage() {
  const [step, setStep] = useState<'form' | 'review' | 'success'>('form');
  const [formData, setFormData] = useState({ recipient: '', amount: '', narration: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [receipt, setReceipt] = useState<any>(null);
  const { balance, transfer } = useWallet();
  const navigate = useNavigate();

  const amountNum = parseFloat(formData.amount.replace(/,/g, '')) || 0;
  const isInsufficient = amountNum > balance;

  const handleFormatAmount = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value) {
      setFormData({ ...formData, amount: Number(value).toLocaleString('en-US') });
    } else {
      setFormData({ ...formData, amount: '' });
    }
  };

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.recipient || !formData.amount) return;
    setStep('review');
  };

  const handleConfirm = async () => {
    setIsLoading(true);
    try {
      const tx = await transfer(amountNum, formData.recipient, formData.narration);
      setReceipt(tx);
      setStep('success');
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  if (step === 'success' && receipt) {
    return (
      <div className="max-w-md mx-auto mt-8">
        <Card className="text-center py-10">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Transfer Successful</h2>
          <p className="text-slate-500 mb-8">Your money has been sent securely.</p>

          <div className="bg-slate-50 rounded-xl p-6 mb-8 text-left space-y-4">
            <div className="flex justify-between border-b border-slate-200 pb-4">
              <span className="text-slate-500">Amount</span>
              <span className="font-bold text-slate-900">₦{receipt.amount.toLocaleString('en-NG', { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-4">
              <span className="text-slate-500">Recipient</span>
              <span className="font-medium text-slate-900">{receipt.recipient}</span>
            </div>
            <div className="flex justify-between border-b border-slate-200 pb-4">
              <span className="text-slate-500">Reference</span>
              <span className="font-medium text-slate-900">{receipt.reference}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Date</span>
              <span className="font-medium text-slate-900">{new Date(receipt.date).toLocaleDateString()}</span>
            </div>
          </div>

          <Button fullWidth size="lg" onClick={() => navigate('/dashboard')}>Done</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Send Money</h1>
        <p className="text-slate-500">Transfer funds instantly to any account.</p>
      </div>

      <Card>
        <div className="bg-primary-50 rounded-xl p-4 mb-6 flex justify-between items-center border border-primary-100">
          <span className="text-primary-700 font-medium">Available Balance</span>
          <span className="text-xl font-bold text-primary-700">
            ₦{balance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
          </span>
        </div>

        <form onSubmit={handleReview} className="space-y-5">
          <Input
            label="Recipient Account / Username"
            placeholder="e.g. 0123456789 or @username"
            value={formData.recipient}
            onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
            leftIcon={<User className="w-4 h-4" />}
            required
          />

          <div className="relative">
            <Input
              label="Amount"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleFormatAmount}
              leftIcon={<span className="font-semibold text-slate-500">₦</span>}
              error={isInsufficient ? 'Insufficient funds' : undefined}
              required
            />
          </div>

          <Input
            label="Narration (Optional)"
            placeholder="What's this for?"
            value={formData.narration}
            onChange={(e) => setFormData({ ...formData, narration: e.target.value })}
            leftIcon={<FileText className="w-4 h-4" />}
          />

          <Button
            type="submit"
            fullWidth
            size="lg"
            className="mt-4"
            disabled={!formData.recipient || !formData.amount || isInsufficient}
            leftIcon={<SendHorizontal className="w-4 h-4" />}
          >
            Continue
          </Button>
        </form>
      </Card>

      <Modal isOpen={step === 'review'} onClose={() => setStep('form')} title="Confirm Transfer">
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-slate-500 mb-1">You are about to send</p>
            <h3 className="text-4xl font-bold text-slate-900">₦{formData.amount}</h3>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-500">To</span>
              <span className="font-medium text-slate-900">{formData.recipient}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Fee</span>
              <span className="font-medium text-emerald-600">Free</span>
            </div>
            {formData.narration && (
              <div className="flex justify-between">
                <span className="text-slate-500">Narration</span>
                <span className="font-medium text-slate-900">{formData.narration}</span>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <Button variant="outline" fullWidth onClick={() => setStep('form')} disabled={isLoading}>Cancel</Button>
            <Button fullWidth onClick={handleConfirm} isLoading={isLoading}>Confirm & Send</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}