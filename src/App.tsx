import { useEffect, useState } from 'react';
import { Transaction } from './types';
import { supabase } from './lib/supabase';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import DashboardCharts from './components/DashboardCharts';
import { LayoutDashboard, Wallet2, TrendingUp, Calendar, PieChart as PieChartIcon, Search, Bell } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Carregar dados iniciais do Supabase
  useEffect(() => {
    async function fetchTransactions() {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .order('date', { ascending: false });

      if (error) {
        console.error('Erro ao buscar transações:', error);
      } else {
        setTransactions(data || []);
      }
      setIsLoading(false);
    }

    fetchTransactions();

    // Inscrição em tempo real (Realtime)
    const channel = supabase
      .channel('schema-db-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'transactions' },
        () => fetchTransactions()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const addTransaction = async (newTransaction: Omit<Transaction, 'id'>) => {
    const { error } = await supabase
      .from('transactions')
      .insert([newTransaction]);

    if (error) {
      alert('Erro ao salvar transação: ' + error.message);
    }
  };

  const deleteTransaction = async (id: string) => {
    const { error } = await supabase
      .from('transactions')
      .delete()
      .eq('id', id);

    if (error) {
      alert('Erro ao excluir transação: ' + error.message);
    }
  };

  const totals = transactions.reduce((acc, curr) => {
    if (curr.type === 'income') acc.income += curr.amount;
    else acc.expenses += curr.amount;
    return acc;
  }, { income: 0, expenses: 0 });

  const balance = totals.income - totals.expenses;

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-900 font-sans overflow-hidden">
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-indigo-200">
              $
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800">Finansify</span>
          </div>
          <nav className="space-y-2">
            <a href="#" className="flex items-center gap-3 px-4 py-3 bg-indigo-50 text-indigo-700 rounded-2xl font-semibold transition-all">
              <LayoutDashboard className="w-5 h-5" />
              Visão Geral
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-2xl transition-colors font-medium">
              <TrendingUp className="w-5 h-5" />
              Transações
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-2xl transition-colors font-medium">
              <Calendar className="w-5 h-5" />
              Orçamentos
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 rounded-2xl transition-colors font-medium">
              <PieChartIcon className="w-5 h-5" />
              Relatórios
            </a>
          </nav>
        </div>
        
        <div className="mt-auto p-6">
          <div className="bg-slate-900 rounded-[2rem] p-6 text-white shadow-xl shadow-slate-200">
            <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-1 font-bold">Plano Premium</p>
            <p className="text-sm font-semibold mb-4 leading-snug">Dicas de IA ativadas para seu perfil</p>
            <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-xs font-bold transition-colors">
              Ver Detalhes
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-y-auto">
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 flex items-center justify-between sticky top-0 z-30">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Olá, Ricardo!</h1>
            <p className="text-sm text-slate-400 font-medium tracking-wide">Aqui está o resumo financeiro hoje.</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative hidden lg:block">
              <input 
                type="text" 
                placeholder="Buscar transação..." 
                className="bg-slate-100 border-none rounded-full py-2.5 pl-11 pr-5 text-sm w-64 focus:ring-2 focus:ring-indigo-500/20 transition-all outline-none"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3" />
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
              <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center font-bold text-slate-500">
                R
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8 space-y-8 max-w-7xl">
          {/* Summary Cards */}
          <SummaryCards 
            balance={balance} 
            income={totals.income} 
            expenses={totals.expenses} 
          />

          <div className="grid grid-cols-12 gap-8">
            {/* Charts Section */}
            <div className="col-span-12 lg:col-span-8">
              {transactions.length > 0 ? (
                <DashboardCharts transactions={transactions} />
              ) : (
                <div className="bg-white rounded-[2rem] p-12 border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-4">
                    <PieChartIcon className="w-8 h-8 text-slate-200" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">Sem dados para análise</h3>
                  <p className="text-slate-400 text-sm max-w-xs mt-2">
                    Adicione suas primeiras transações para ver os gráficos de desempenho.
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar Stats Column (Mocked visual from design) */}
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <div className="bg-emerald-50 rounded-[2rem] p-8 border border-emerald-100 relative overflow-hidden group">
                <div className="relative z-10">
                  <h3 className="font-bold text-emerald-900 mb-1">Meta de Economia</h3>
                  <p className="text-xs text-emerald-700 mb-6 font-medium">Viagem para o Exterior</p>
                  <div className="flex justify-between text-sm font-bold text-emerald-900 mb-3">
                    <span>R$ 8.500</span>
                    <span>75%</span>
                  </div>
                  <div className="h-2.5 bg-white/50 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '75%' }}
                      className="h-full bg-emerald-500 rounded-full"
                    ></motion.div>
                  </div>
                </div>
                <div className="absolute -right-4 -bottom-4 opacity-5 text-8xl flex items-center justify-center transition-transform group-hover:scale-110">
                  ✈️
                </div>
              </div>
              
              <div className="bg-indigo-900 rounded-[2rem] p-8 text-white relative overflow-hidden group">
                <div className="relative z-10">
                  <p className="text-[10px] uppercase tracking-widest text-indigo-300 font-bold mb-1">Dica do Mês</p>
                  <h3 className="text-lg font-bold leading-tight mb-4">Sua economia cresceu 12% este mês.</h3>
                  <button className="text-xs font-bold bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-lg">
                    Ver relatório completo
                  </button>
                </div>
                <div className="absolute -right-6 -top-6 opacity-10 text-9xl group-hover:rotate-12 transition-transform">
                  📈
                </div>
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="col-span-12">
              <TransactionList 
                transactions={transactions} 
                onDelete={deleteTransaction} 
              />
            </div>
          </div>
        </div>

        {/* Add Transaction Floating FAB */}
        <TransactionForm onAdd={addTransaction} />
        
        {/* Mobile Spacer */}
        <div className="h-20 md:hidden"></div>
      </main>
    </div>
  );
}
