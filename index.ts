import { program } from "commander";

program
  .command("add")
  .description("Add an expense.")
  .requiredOption("--description <string>", "The description of the expense")
  .requiredOption("--amount <number>", "The amount of the expense")
  .action((options) => {
    console.log(options);
  });

program.parse();
