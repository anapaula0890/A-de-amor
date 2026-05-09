import { Trash2, Smartphone, Utensils, Car, Home, Gamepad2, HeartPulse, GraduationCap, ShoppingBag, Zap, Briefcase, Code, TrendingUp, Gift, MoreHorizontal } from 'lucide-react';
import { Transaction, CATEGORY_ICONS } from '../types';
import { formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const Icons: Record<string, any> = {
  Smartphone, Utensils, Car, Home, Gamepad2, HeartPulse, GraduationCap, ShoppingBag, Zap, Briefcase, Code, TrendingUp, Gift, MoreHorizontal
};

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export default function TransactionList({ transactions, onDelete }: TransactionListProps) {
  const sortedTransactions = [...transactions].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-8 border-b border-slate-100 flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">Transações Recentes</h2>
        <button className="px-5 py-2.5 bg-indigo-50 text-indigo-700 rounded-2xl text-xs font-bold hover:bg-indigo-100 transition-colors uppercase tracking-widest">
          Ver Tudo
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/30">
              <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Descrição</th>
              <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Categoria</th>
              <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Data</th>
              <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-right">Valor</th>
              <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] text-right w-16"></th>
            </tr>
          </thead>
          <tbody className="text-slate-700 divide-y divide-slate-50">
            <AnimatePresence initial={false}>
              {sortedTransactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-16 text-center text-slate-400 italic">
                    Nenhuma transação encontrada. Comece adicionando uma!
                  </td>
                </tr>
              ) : (
                sortedTransactions.map((t) => {
                  const Icon = Icons[CATEGORY_ICONS[t.category]] || MoreHorizontal;
                  return (
                    <motion.tr
                      key={t.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="group hover:bg-slate-50/50 transition-all duration-300"
                    >
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-[1.2rem] flex items-center justify-center transition-transform group-hover:scale-110 ${
                            t.type === 'income' ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'
                          }`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-bold text-slate-800 tracking-tight">{t.description}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                          t.type === 'income' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {t.category}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-sm text-slate-500 font-medium">
                        {format(parseISO(t.date), 'dd MMM, yyyy', { locale: ptBR })}
                      </td>
                      <td className={`px-8 py-5 text-right font-bold tracking-tight ${
                        t.type === 'income' ? 'text-emerald-600' : 'text-slate-900'
                      }`}>
                        {t.type === 'income' ? '+' : '-'} {formatCurrency(t.amount)}
                      </td>
                      <td className="px-8 py-5 text-right">
                        <button
                          onClick={() => onDelete(t.id)}
                          className="p-2 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
