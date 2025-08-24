export interface Expense {
  id: number;
  date: string;
  description: string;
  amount: number;
}

type ExpenseInput = Omit<Expense, "date" | "id">;

export interface ExpenseModel {
  getExpenses(): Expense[];
  updateExpense(input: Partial<ExpenseInput> & { id: number }): boolean;
  addExpense(input: ExpenseInput): boolean;
  deleteExpense(id: number): boolean;
}
