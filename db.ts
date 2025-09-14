import type { Expense, ExpenseModel } from "./types";
import { JSONFileSyncPreset } from "lowdb/node";

const db = JSONFileSyncPreset<{
  expenses: Expense[];
}>("./db.json", { expenses: [] });

export class ExpenseDBModal implements ExpenseModel {
  constructor() {}

  getExpenses(): Expense[] {
    return db.data.expenses;
  }

  deleteExpense(id: string) {
    db.update((data) => {
      data.expenses = data.expenses.filter((e) => e.id !== id);
    });
  }

  updateExpense(input: Parameters<ExpenseModel["updateExpense"]>[0]) {
    db.update((data) => {
      let expense = data.expenses.find((e) => e.id === input.id)!;
      expense.description = expense.description ?? input.description;
      expense.amount = expense.amount ?? input.amount;
    });
  }

  addExpense(input: { description: string; amount: number }) {
    db.update((data) => {
      data.expenses.push({
        id: crypto.randomUUID(),
        amount: input.amount,
        date: new Date().toISOString(),
        description: input.description,
      });
    });
  }
}
