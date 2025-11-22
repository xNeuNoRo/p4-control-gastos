import {
  type BudgetActions,
  type BudgetState,
} from "../../reducers/budgetReducer";
import { createContext, type Dispatch } from "react";

type BudgetContextProps = {
  state: BudgetState;
  dispatch: Dispatch<BudgetActions>;
  spentBudget: number;
  availableBudget: number;
};

export const BudgetContext = createContext<BudgetContextProps>(
  {} as BudgetContextProps // o se puede poner null!
);
