import { useMemo } from "react";
import { useBudget } from "../hooks/useBudget";
import ExpenseDetail from "./ExpenseDetail";

export default function ExpenseList() {
  const { state } = useBudget();
  const { expenses, currentCategory } = state;

  const filteredExpenses = currentCategory
    ? expenses.filter((exp) => exp.category === currentCategory)
    : expenses;

  const isEmpty = useMemo(
    () => filteredExpenses.length === 0,
    [filteredExpenses]
  );

  return (
    <div className="mt-10 bg-white shadow-lg rounded-lg p-10">
      {isEmpty ? (
        <p className="text-gray-600 text-center text-2xl font-bold">
          No Hay Gastos
        </p>
      ) : (
        <>
          <p className="text-gray-600 text-center text-2xl font-bold my-5">
            Listado de Gastos
          </p>
          {filteredExpenses.map((exp) => (
            <ExpenseDetail key={exp.id} expense={exp} />
          ))}
        </>
      )}
    </div>
  );
}
