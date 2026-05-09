import { ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

interface SummaryCardsProps {
  balance: number;
  income: number;
  expenses: number;
}

export default function SummaryCards({ balance, income, expenses }: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-indigo-600 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-indigo-100 flex flex-col justify-between relative overflow-hidden group"
      >
        <div className="relative z-10">
          <p className="text-indigo-100 text-xs font-bold uppercase tracking-widest mb-2">Saldo Total</p>
          <h3 className="text-4xl font-bold tracking-tight mb-6">{formatCurrency(balance)}</h3>
          <div className="flex items-center gap-2 text-[10px] font-bold bg-indigo-500/30 w-fit px-3 py-1.5 rounded-full backdrop-blur-sm">
            <span className="text-emerald-300">▲ 12%</span> em relação ao mês anterior
          </div>
        </div>
        <div className="absolute -right-6 -bottom-6 opacity-10 text-9xl transition-transform group-hover:scale-110">
          💰
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Receitas</p>
            <ArrowUpCircle className="w-5 h-5 text-emerald-500" />
          </div>
          <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{formatCurrency(income)}</h3>
        </div>
        <div className="mt-8 space-y-2">
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>Meta Mensal</span>
            <span>85%</span>
          </div>
          <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '85%' }}
              className="h-full bg-emerald-500"
            ></motion.div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-100 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Despesas</p>
            <ArrowDownCircle className="w-5 h-5 text-rose-500" />
          </div>
          <h3 className="text-3xl font-bold text-slate-800 tracking-tight">{formatCurrency(expenses)}</h3>
        </div>
        <div className="mt-8 space-y-2">
          <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>Uso do Orçamento</span>
            <span>45%</span>
          </div>
          <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '45%' }}
              className="h-full bg-rose-500"
            ></motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
