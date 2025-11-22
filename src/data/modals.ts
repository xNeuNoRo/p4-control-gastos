import BudgetForm from "../components/BudgetForm";
import ExpenseForm from "../components/ExpenseForm";
import type { Modals } from "../types";

export const modalList: Modals[] = [
  { id: "1", component: ExpenseForm },
  { id: "2", component: BudgetForm },
];
