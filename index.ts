import { program } from "commander";
import { ExpenseDBModal } from "./db";

const expenseModal = new ExpenseDBModal();

program
  .command("add")
  .description("Add an expense.")
  .requiredOption(
    "--description <string>",
    "The description of the expense",
  )
  .requiredOption("--amount <number>", "The amount of the expense")
  .action((options) => {
    expenseModal.addExpense({
      amount: options.amount,
      description: options.description,
    });
  });

program.parse();
