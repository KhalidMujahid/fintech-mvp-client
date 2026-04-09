import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '../components/common/Card';
import { useWallet } from '../context/WalletContext';

export function DashboardPage() {
  const { transactions, balance } = useWallet();

  const recentTransactions = transactions.slice(0, 5);
  const income = transactions.filter(t => t.direction === 'credit').reduce((sum, t) => sum + t.amount, 0);
  const spend = transactions.filter(t => t.direction === 'debit').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-primary-600 text-white rounded-2xl p-6">
            <p className="text-primary-100 text-sm font-medium mb-2">Available Balance</p>
            <h2 className="text-4xl font-bold mb-6">
              <span className="text-2xl font-normal opacity-80 mr-1">₦</span>
              {balance.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
            </h2>
            <div className="flex gap-4">
              <Link to="/fund" className="flex-1 bg-white/10 rounded-xl p-3 text-center text-sm font-medium hover:bg-white/20 transition-colors">
                Fund Wallet
              </Link>
              <Link to="/withdraw" className="flex-1 bg-white/10 rounded-xl p-3 text-center text-sm font-medium hover:bg-white/20 transition-colors">
                Withdraw
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <Link to="/transfer" className="bg-white p-4 rounded-xl border border-slate-100 text-center hover:border-primary-200 hover:shadow-sm transition-all">
              <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <span className="text-sm font-medium text-slate-700">Send</span>
            </Link>
            <Link to="/fund" className="bg-white p-4 rounded-xl border border-slate-100 text-center hover:border-primary-200 hover:shadow-sm transition-all">
              <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <span className="text-sm font-medium text-slate-700">Fund</span>
            </Link>
            <Link to="/history" className="bg-white p-4 rounded-xl border border-slate-100 text-center hover:border-primary-200 hover:shadow-sm transition-all">
              <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center mx-auto mb-2">
                <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <span className="text-sm font-medium text-slate-700">History</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-1">
          <Card className="h-full flex flex-col">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Monthly Overview</h3>
            <div className="space-y-4 flex-1">
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="flex items-center gap-2 text-emerald-700 mb-1">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">Total Income</span>
                </div>
                <div className="text-2xl font-bold text-emerald-700">
                  ₦{income.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                </div>
              </div>

              <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                <div className="flex items-center gap-2 text-red-700 mb-1">
                  <TrendingDown className="w-4 h-4" />
                  <span className="text-sm font-medium">Total Spend</span>
                </div>
                <div className="text-2xl font-bold text-red-700">
                  ₦{spend.toLocaleString('en-NG', { minimumFractionDigits: 2 })}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-900">Recent Transactions</h3>
          <Link to="/history" className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {recentTransactions.length === 0 ? (
          <div className="text-center py-8 text-slate-500">No transactions yet</div>
        ) : (
          <div className="space-y-3">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.direction === 'credit' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                    {tx.direction === 'credit' ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                      </svg>
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{tx.description}</p>
                    <p className="text-sm text-slate-500">{new Date(tx.date).toLocaleDateString()}</p>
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
          </div>
        )}
      </Card>
    </div>
  );
}