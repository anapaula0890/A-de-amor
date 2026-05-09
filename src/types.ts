export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
}

export const CATEGORIES = {
  income: ['Salário', 'Freelance', 'Investimentos', 'Presente', 'Outros'],
  expense: [
    'Alimentação',
    'Transporte',
    'Moradia',
    'Lazer',
    'Saúde',
    'Educação',
    'Vestuário',
    'Contas Fixas',
    'Outros'
  ]
};

export const CATEGORY_ICONS: Record<string, string> = {
  'Alimentação': 'Utensils',
  'Transporte': 'Car',
  'Moradia': 'Home',
  'Lazer': 'Gamepad2',
  'Saúde': 'HeartPulse',
  'Educação': 'GraduationCap',
  'Vestuário': 'ShoppingBag',
  'Contas Fixas': 'Zap',
  'Salário': 'Briefcase',
  'Freelance': 'Code',
  'Investimentos': 'TrendingUp',
  'Presente': 'Gift',
  'Outros': 'MoreHorizontal'
};
