const TransactionItem = ({ transaction }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/20';
      case 'pending': return 'text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/20';
      case 'failed': return 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/20';
      default: return 'text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/20';
    }
  };

  const getTypeIcon = (type) => {
    const icons = {
      'add-money': '➕',
      'send-money': '➡️',
      'payment': '💳'
    };
    return icons[type] || '📋';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="p-6 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center text-white text-lg font-bold shadow-lg">
            {getTypeIcon(transaction.type)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-slate-900 dark:text-white truncate">{transaction.type?.replace('-', ' ').toUpperCase()}</p>
            <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
              {transaction.receiver ? `To ${transaction.receiver.name}` : transaction.receiverPhone}
            </p>
          </div>
        </div>
        <div className="text-right ml-4">
          <p className={`font-bold text-lg ${
            transaction.status === 'success' 
              ? 'text-emerald-600 dark:text-emerald-400' 
              : 'text-slate-900 dark:text-white'
          }`}>
            {transaction.amount > 0 ? `+₹${transaction.amount.toFixed(2)}` : `-₹${Math.abs(transaction.amount).toFixed(2)}`}
          </p>
          <p className={`text-xs font-medium ${getStatusColor(transaction.status)} px-2 py-1 rounded-full mt-1 max-w-max`}>
            {transaction.status?.toUpperCase()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{formatDate(transaction.createdAt)}</p>
          {transaction.reference !== 'N/A' && (
            <p className="text-xs font-mono bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded mt-1">
              {transaction.reference}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;

