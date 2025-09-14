export interface Expense {
  id: string;
  date: string;
  description: string;
  amount: number;
}

type ExpenseInput = Omit<Expense, "date" | "id">;

export interface ExpenseModel {
  getExpenses(): Expense[];
  updateExpense(input: Partial<ExpenseInput> & { id: string }): void;
  addExpense(input: ExpenseInput): void;
  deleteExpense(id: string): void;
}
