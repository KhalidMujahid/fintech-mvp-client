import { Outlet, Link } from 'react-router-dom';
import { Wallet, ShieldCheck, Zap, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

export function AuthLayout() {
  return (
    <div className="min-h-screen flex bg-white">
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 sm:p-12 md:p-24 lg:p-32 relative z-10">
        <div className="max-w-md w-full mx-auto">
          <Link
            to="/"
            className="flex items-center gap-2 text-primary-600 mb-12"
          >
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">PayFlow</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Outlet />
          </motion.div>
        </div>
      </div>

      <div className="hidden lg:flex lg:w-1/2 bg-primary-900 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-primary-800/50 blur-3xl" />
          <div className="absolute top-[40%] -left-[20%] w-[60%] h-[60%] rounded-full bg-primary-700/30 blur-3xl" />
          <div className="absolute -bottom-[10%] right-[10%] w-[50%] h-[50%] rounded-full bg-emerald-500/20 blur-3xl" />
        </div>

        <div className="relative z-10 max-w-lg text-white">
          <h2 className="text-4xl font-bold mb-6 leading-tight">
            The fastest way to send and receive money.
          </h2>
          <p className="text-primary-100 text-lg mb-12">
            Join thousands of users who trust PayFlow for their daily transactions. Secure, fast, and reliable.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                <ShieldCheck className="w-6 h-6 text-emerald-300" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Bank-grade Security</h4>
                <p className="text-primary-200 text-sm">Your money is protected by advanced encryption.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                <Zap className="w-6 h-6 text-emerald-300" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">Instant Transfers</h4>
                <p className="text-primary-200 text-sm">Send money to any bank account in seconds.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-sm">
                <Clock className="w-6 h-6 text-emerald-300" />
              </div>
              <div>
                <h4 className="font-semibold text-lg">24/7 Support</h4>
                <p className="text-primary-200 text-sm">We're here to help you anytime, anywhere.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}