import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, CreditCard, Lock, Loader2, X, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';

const PaymentModal = ({ amount, isOpen, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [upiId, setUpiId] = useState('');

  if (!isOpen) return null;

  const handlePayment = async (e) => {
    e.preventDefault();
    if (paymentMethod === 'upi' && !upiId.includes('@')) {
        toast.error('Invalid UPI format. Must contain @');
        return;
    }

    setLoading(true);
    try {
      await onSuccess({ paymentMethod, upiId, cardNumber });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-100 dark:border-slate-800"
      >
        {/* Header */}
        <div className="bg-indigo-600 p-6 text-white flex justify-between items-start relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Lock size={120} />
          </div>
          <div className="relative z-10 w-full">
            <div className="flex justify-between items-center mb-4">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2">
                <ShieldCheck size={14} /> Escrow Gateway
              </span>
              <button onClick={onClose} className="hover:bg-white/20 p-1 rounded-full transition-colors"><X size={20}/></button>
            </div>
            <h3 className="text-3xl font-black mb-1">₹{amount}</h3>
            <p className="text-indigo-200 text-sm font-medium">To be held securely until project completion</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="bg-amber-50 dark:bg-amber-900/10 text-amber-600 dark:text-amber-500 p-3 rounded-xl flex items-start gap-3 mb-6 text-xs font-bold leading-relaxed border border-amber-100 dark:border-amber-900/30">
             <AlertCircle size={16} className="shrink-0 mt-0.5" />
             <p>Your payment is held in a protected bank account. Freelancers only get paid when you are 100% satisfied with the delivery.</p>
          </div>

          <div className="flex gap-2 mb-6">
            <button 
                type="button" 
                onClick={() => setPaymentMethod('card')}
                className={`flex-1 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 border transition-all ${paymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 dark:border-slate-800 text-slate-500'}`}
            >
              <CreditCard size={16} /> Credit / Debit
            </button>
            <button 
                type="button" 
                onClick={() => setPaymentMethod('upi')}
                className={`flex-1 py-3 rounded-xl text-sm font-bold flex flex-col items-center justify-center border transition-all ${paymentMethod === 'upi' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200 dark:border-slate-800 text-slate-500'}`}
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" alt="UPI" className={`h-4 opacity-${paymentMethod === 'upi' ? '100' : '50 grayscale'}`} />
            </button>
          </div>

          <form onSubmit={handlePayment} className="space-y-4">
            {paymentMethod === 'card' && (
              <>
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 block">Card Number</label>
                  <input 
                    type="text" 
                    placeholder="0000 0000 0000 0000" 
                    required 
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 font-medium"
                  />
                </div>
                <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 block">Expiry</label>
                      <input type="text" placeholder="MM/YY" required className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 font-medium"/>
                    </div>
                    <div className="flex-1">
                      <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 block">CVV</label>
                      <input type="password" placeholder="•••" required className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 font-medium"/>
                    </div>
                </div>
              </>
            )}

            {paymentMethod === 'upi' && (
              <div>
                 <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 block">UPI ID</label>
                 <input 
                    type="text" 
                    placeholder="example@okhdfcbank" 
                    required 
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-indigo-600 font-medium"
                 />
              </div>
            )}

            <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-4 mt-4 font-black flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-indigo-600/20 disabled:scale-100 active:scale-95"
            >
              {loading ? (
                <><Loader2 className="animate-spin" size={18} /> Processing Secure Payment...</>
              ) : (
                <><Lock size={18} /> Fund Escrow ₹{amount}</>
              )}
            </button>
            <p className="text-center text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-4 flex items-center justify-center gap-1">
               <ShieldCheck size={12}/> 256-bit SSL Encrypted
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default PaymentModal;
