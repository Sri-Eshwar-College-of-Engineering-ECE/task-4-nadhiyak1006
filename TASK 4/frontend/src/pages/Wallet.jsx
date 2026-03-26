import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { 
  PlusIcon,
  ArrowLeftIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline';

const Wallet = () => {
  const { user } = useAuth();
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(false);
  const [recentTx, setRecentTx] = useState([]);

  const { register: registerAdd, handleSubmit: handleAdd, reset: resetAdd, formState: { errors: errorsAdd } } = useForm();
  const { register: registerSend, handleSubmit: handleSend, reset: resetSend, formState: { errors: errorsSend } } = useForm();

  useEffect(() => {
    fetchWallet();
  }, []);

  const fetchWallet = async () => {
    try {
      const response = await api.get('/wallet');
      setBalance(response.data.balance);
    } catch (error) {
      console.error('Wallet fetch error:', error);
    }
  };

  const addMoney = async (data) => {
    try {
      setLoading(true);
      const response = await api.post('/wallet/add-money', data);
      setBalance(response.data.wallet.balance);
      resetAdd();
      alert(`₹${data.amount} added! Ref: ${response.data.transactionRef}`);
    } catch (error) {
      alert(error.response?.data?.error || 'Add money failed');
    } finally {
      setLoading(false);
    }
  };

  const sendMoney = async (data) => {
    try {
      setLoading(true);
      await api.post('/wallet/send-money', data);
      // Refresh balance
      const response = await api.get('/wallet');
      setBalance(response.data.balance);
      resetSend();
      alert('Money sent successfully!');
    } catch (error) {
      alert(error.response?.data?.error || 'Send money failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Wallet</h1>

      <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl p-8 text-white shadow-2xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-emerald-100 text-lg font-medium">Current Balance</p>
            <p className="text-4xl font-bold mt-2">₹{balance.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</p>
          </div>
          <div className="w-24 h-24 bg-white/20 rounded-2xl flex items-center justify-center">
            <div className="w-16 h-16 bg-white/30 rounded-xl flex items-center justify-center">
              💳
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Add Money */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-700/50">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
            <PlusIcon className="w-6 h-6 text-emerald-600" />
            Add Money
          </h3>
          <form onSubmit={handleAdd(addMoney)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Amount (₹)
              </label>
              <input
                type="number"
                step="0.01"
                className={`input-field ${errorsAdd.amount ? 'border-red-500' : ''}`}
                placeholder="Enter amount"
                {...registerAdd('amount', { 
                  required: 'Amount is required',
                  min: { value: 10, message: 'Minimum ₹10' }
                })}
              />
              {errorsAdd.amount && <p className="mt-1 text-sm text-red-600">{errorsAdd.amount.message}</p>}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3"
            >
              {loading ? 'Processing...' : 'Add Money'}
            </button>
          </form>
        </div>

        {/* Send Money */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-200/50 dark:border-slate-700/50">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
            <ArrowRightIcon className="w-6 h-6 text-blue-600" />
            Send Money
          </h3>
          <form onSubmit={handleSend(sendMoney)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                className={`input-field ${errorsSend.phone ? 'border-red-500' : ''}`}
                placeholder="10 digit phone"
                {...registerSend('phone', { 
                  required: 'Phone is required',
                  pattern: { value: /^\\d{10}$/, message: '10 digits only' }
                })}
              />
              {errorsSend.phone && <p className="mt-1 text-sm text-red-600">{errorsSend.phone.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Amount (₹)
              </label>
              <input
                type="number"
                step="0.01"
                className={`input-field ${errorsSend.amount ? 'border-red-500' : ''}`}
                placeholder="Enter amount"
                {...registerSend('amount', { 
                  required: 'Amount is required',
                  min: { value: 1, message: 'Minimum ₹1' }
                })}
              />
              {errorsSend.amount && <p className="mt-1 text-sm text-red-600">{errorsSend.amount.message}</p>}
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all"
            >
              {loading ? 'Sending...' : 'Send Money'}
            </button>
          </form>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Recent Transactions</h3>
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg overflow-hidden">
          <div className="divide-y divide-slate-200 dark:divide-slate-700">
            {recentTx.length === 0 ? (
              <div className="p-8 text-center text-slate-500 dark:text-slate-400">
                No recent transactions
              </div>
            ) : (
              recentTx.map((tx) => (
                <div key={tx.id} className="p-6 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center">
                        <ArrowRightIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">{tx.type}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">to {tx.to}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                        +₹{tx.amount}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{tx.date}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;

