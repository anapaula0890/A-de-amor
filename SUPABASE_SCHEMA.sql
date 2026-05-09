-- Tabela de Transações
CREATE TABLE transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  description TEXT NOT NULL,
  amount DECIMAL(12,2) NOT NULL,
  type TEXT CHECK (type IN ('income', 'expense')) NOT NULL,
  category TEXT NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE
);

-- Habilitar Row Level Security (Segurança Básica)
-- Para este exemplo inicial, permitiremos acesso público se você não estiver usando Auth.
-- Em produção, você deve associar transações a um user_id.
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permitir acesso total para testes" ON transactions
  FOR ALL USING (true) WITH CHECK (true);
