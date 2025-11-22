import type { Category, DraftExpense, Expense, Modals } from "../types";

export type BudgetActions =
  | {
      type: "add-budget";
      payload: { budget: number };
    }
  | { type: "show-modal"; payload: { id: Modals["id"] } }
  | { type: "close-modal" }
  | { type: "add-expense"; payload: { newExpense: DraftExpense } }
  | { type: "remove-expense"; payload: { id: Expense["id"] } }
  | { type: "get-expense-by-id"; payload: { id: Expense["id"] } }
  | { type: "update-expense"; payload: { editExpense: Expense } }
  | { type: "reset-app" }
  | { type: "add-filter-category"; payload: { id: Category["id"] } }
  | { type: "edit-budget"; payload: { newBudget: BudgetState["budget"] } };

export type BudgetState = {
  budget: number;
  modal: boolean;
  modalId: string;
  expenses: Expense[];
  editingId: Expense["id"];
  currentCategory: Category["id"];
};

const initialBudget = (): number => {
  const budget = localStorage.getItem("budget");
  return budget ? +budget : 0;
};

const localStorageExpenses = (): Expense[] => {
  const expenses = localStorage.getItem("expenses");
  return expenses ? JSON.parse(expenses) : [];
};

export const initialState: BudgetState = {
  budget: initialBudget(),
  modal: false,
  modalId: "",
  expenses: localStorageExpenses(),
  editingId: "",
  currentCategory: "",
};

const createExpense = (draftExpense: DraftExpense): Expense => {
  return {
    id: crypto.randomUUID(),
    ...draftExpense,
  };
};

export const budgetReducer = (
  state: BudgetState = initialState,
  action: BudgetActions
) => {
  if (action.type === "add-budget") {
    return {
      ...state,
      budget: action.payload.budget,
    };
  } else if (action.type === "show-modal") {
    return {
      ...state,
      modalId: action.payload.id,
      modal: true,
    };
  } else if (action.type === "close-modal") {
    return {
      ...state,
      editingId: "",
      modal: false,
      modalId: "",
    };
  } else if (action.type === "add-expense") {
    const newExpense = createExpense(action.payload.newExpense);

    return {
      ...state,
      expenses: [...state.expenses, newExpense],
      modal: false,
    };
  } else if (action.type === "remove-expense") {
    return {
      ...state,
      expenses: state.expenses.filter((exp) => exp.id !== action.payload.id),
    };
  } else if (action.type === "get-expense-by-id") {
    return {
      ...state,
      editingId: action.payload.id,
      modal: true,
      modalId: "1",
    };
  } else if (action.type === "update-expense") {
    const expenseIndex = state.expenses.findIndex(
      (exp) => exp.id === state.editingId
    );

    const updatedExpenses = [...state.expenses];
    updatedExpenses[expenseIndex] = action.payload.editExpense;

    return {
      ...state,
      editingId: "",
      modal: false,
      expenses: updatedExpenses,
    };
  } else if (action.type === "reset-app") {
    return {
      ...state,
      expenses: [],
      budget: 0,
    };
  } else if (action.type === "add-filter-category") {
    return {
      ...state,
      currentCategory: action.payload.id,
    };
  } else if (action.type === "edit-budget") {
    return {
      ...state,
      budget: action.payload.newBudget,
      modal: false,
      modalId: "",
    };
  }

  return state;
};
