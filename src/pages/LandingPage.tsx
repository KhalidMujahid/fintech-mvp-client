import { Link } from 'react-router-dom';
import { Wallet, ShieldCheck, Zap, ArrowRight, CheckCircle2, Smartphone } from 'lucide-react';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <header className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-primary-600">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">PayFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
          <a href="#security" className="hover:text-primary-600 transition-colors">Security</a>
          <a href="#faq" className="hover:text-primary-600 transition-colors">FAQ</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-sm font-medium text-slate-700 hover:text-primary-600 transition-colors">Log in</Link>
          <Link to="/register" className="bg-primary-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm">
            Create Account
          </Link>
        </div>
      </header>

      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 opacity-50 z-0" />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-6 border border-primary-100">
              <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
              The new standard for local payments
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-8 tracking-tight leading-[1.1]">
              Move money with{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-emerald-400">confidence.</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Fast, secure, and reliable transfers. Manage your wallet, send money to anyone, and track your expenses all in one place.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="w-full sm:w-auto bg-primary-600 text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/20 flex items-center justify-center gap-2 group">
                Get Started for Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/login" className="w-full sm:w-auto bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl text-lg font-medium hover:bg-slate-50 transition-colors flex items-center justify-center">
                Sign In to Account
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Everything you need to manage your money</h2>
            <p className="text-lg text-slate-600">Built for speed and reliability, PayFlow gives you complete control over your finances.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Instant Transfers', desc: 'Send money to any bank account instantly. No more waiting for hours.' },
              { icon: ShieldCheck, title: 'Secure Wallet', desc: 'Your funds are protected by bank-grade security and encryption.' },
              { icon: Smartphone, title: 'Easy Withdrawals', desc: 'Withdraw your funds to your local bank account anytime, anywhere.' }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="security" className="py-24 bg-primary-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Bank-grade security you can trust</h2>
              <p className="text-primary-100 text-lg mb-8 leading-relaxed">
                We take your security seriously. Our platform uses advanced encryption and multi-factor authentication to ensure your money and data are always safe.
              </p>
              <ul className="space-y-4">
                {['End-to-end encryption for all transactions', 'Two-factor authentication (2FA)', 'Real-time fraud monitoring', 'NDIC Insured deposits'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-primary-50">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-800 to-emerald-600 rounded-2xl transform rotate-3 scale-105 opacity-50 blur-lg" />
              <div className="bg-primary-800 border border-primary-700 p-8 rounded-2xl relative z-10 shadow-2xl">
                <div className="flex items-center justify-center mb-8">
                  <ShieldCheck className="w-20 h-20 text-emerald-400" />
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold mb-2">100% Secure</div>
                  <div className="text-primary-200">Your transactions are protected by industry-leading security protocols.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-white">
              <Wallet className="w-6 h-6 text-primary-500" />
              <span className="text-xl font-bold tracking-tight">PayFlow</span>
            </div>
            <div className="text-sm">&copy; {new Date().getFullYear()} PayFlow Inc. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}