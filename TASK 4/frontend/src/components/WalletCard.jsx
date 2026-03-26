const WalletCard = ({ balance }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-8 text-white shadow-2xl mb-8 max-w-md mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Wallet Balance</h2>
          <p className="opacity-90">Ready for secure transactions</p>
        </div>
        <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
          💳
        </div>
      </div>
      <div className="space-y-2">
        <p className="text-4xl md:text-5xl font-black leading-tight">
          ₹{balance.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
        </p>
        <p className="text-lg opacity-90">Available balance</p>
      </div>
    </div>
  );
};

export default WalletCard;

