import { BudgetContext } from "./BudgetContext";
import { budgetReducer, initialState } from "../../reducers/budgetReducer";
import { useMemo, useReducer, type ReactNode } from "react";

type BudgetProviderProps = {
  children: ReactNode;
};

export const BudgetProvider = ({ children }: BudgetProviderProps) => {
  const [state, dispatch] = useReducer(budgetReducer, initialState);

  const spentBudget = useMemo(
    () => state.expenses.reduce((total, expense) => total + expense.amount, 0),
    [state.expenses]
  );
  const availableBudget = state.budget - spentBudget;

  return (
    <BudgetContext.Provider
      value={{
        state,
        dispatch,
        spentBudget,
        availableBudget,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
};
