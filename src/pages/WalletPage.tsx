import { Wallet as WalletIcon, ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import { Card } from '../components/common/Card';
import { useWallet } from '../context/WalletContext';

const chartData = [
  { name: 'Mon', balance: 2100000 },
  { name: 'Tue', balance: 2300000 },
  { name: 'Wed', balance: 2250000 },
  { name: 'Thu', balance: 2600000 },
  { name: 'Fri', balance: 2500000 },
  { name: 'Sat', balance: 2800000 },
  { name: 'Sun', balance: 2847500 }
];

export function WalletPage() {
  const { balance, transactions, walletId } = useWallet();
  
  const income = transactions.filter(t => t.direction === 'credit').reduce((sum, t) => sum + t.amount, 0);
  const spend = transactions.filter(t => t.direction === 'debit').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">My Wallet</h1>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600">
          <WalletIcon className="w-4 h-4 text-primary-600" />
          ID: {walletId?.slice(0, 8) || 'N/A'}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 bg-primary-600 text-white border-none flex flex-col justify-center">
          <p className="text-primary-100 text-sm font-medium mb-2">Available Balance</p>
          <h2 className="text-4xl font-bold mb-6">
            <span className="text-2xl font-normal opacity-80 mr-1">₦</span>
            {balance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
          </h2>

          <div className="grid grid-cols-2 gap-4 mt-auto">
            <div className="bg-white/10 rounded-xl p-3">
              <div className="flex items-center gap-1 text-emerald-300 mb-1">
                <ArrowDownLeft className="w-4 h-4" />
                <span className="text-xs font-medium">In (30d)</span>
              </div>
              <p className="font-semibold">₦{income >= 1000 ? `${(income/1000).toFixed(1)}K` : income.toLocaleString()}</p>
            </div>
            <div className="bg-white/10 rounded-xl p-3">
              <div className="flex items-center gap-1 text-red-300 mb-1">
                <ArrowUpRight className="w-4 h-4" />
                <span className="text-xs font-medium">Out (30d)</span>
              </div>
              <p className="font-semibold">₦{spend >= 1000 ? `${(spend/1000).toFixed(1)}K` : spend.toLocaleString()}</p>
            </div>
          </div>
        </Card>

        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-900">Balance History</h3>
            <select className="text-sm border-none bg-slate-50 rounded-lg px-3 py-1.5 text-slate-600 font-medium focus:ring-0 cursor-pointer">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-[250px] flex items-end justify-between gap-2 px-4">
            {chartData.map((item, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div 
                  className="w-full bg-primary-500 rounded-t-lg"
                  style={{ height: `${(item.balance / 3000000) * 200}px` }}
                />
                <span className="text-xs text-slate-500">{item.name}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-slate-900 mb-6">All Transactions</h3>
        <div className="space-y-3">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.direction === 'credit' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                  {tx.direction === 'credit' ? (
                    <ArrowDownLeft className="w-5 h-5" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-slate-900">{tx.description}</p>
                  <p className="text-sm text-slate-500">{new Date(tx.date).toLocaleString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${tx.direction === 'credit' ? 'text-emerald-600' : 'text-red-600'}`}>
                  {tx.direction === 'credit' ? '+' : '-'}₦{tx.amount.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-xs text-slate-500 capitalize">{tx.status}</p>
              </div>
            </div>
          ))}
          {transactions.length === 0 && (
            <div className="text-center py-8 text-slate-500">No transactions yet</div>
          )}
        </div>
      </Card>
    </div>
  );
}