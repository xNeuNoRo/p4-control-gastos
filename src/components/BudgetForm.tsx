import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { useBudget } from "../hooks/useBudget";
import ErrorMessage from "./ErrorMessage";

export default function BudgetForm() {
  const { state, dispatch } = useBudget();
  const [budget, setBudget] = useState(0);
  const [error, setError] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setBudget(e.target.valueAsNumber);
  };

  const isValid = useMemo(() => isNaN(budget) || budget <= 0, [budget]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (state.modalId === "2") {
      const spentBudget = state.expenses.reduce(
        (total, exp) => total + exp.amount,
        0
      );

      if (spentBudget > budget) {
        setError(
          "El nuevo presupuesto no puede ser inferior al total gastado!"
        );
        return;
      }

      dispatch({ type: "edit-budget", payload: { newBudget: budget } });
    } else dispatch({ type: "add-budget", payload: { budget } });
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="flex flex-col space-y-5">
        <label
          htmlFor="budget"
          className="text-4xl text-blue-600 font-bold text-center"
        >
          Definir Presupuesto
        </label>
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <input
          id="budget"
          type="number"
          className="w-full bg-white border border-gray-200 p-2"
          placeholder="Define tu presupuesto"
          name="budget"
          value={budget}
          onChange={handleChange}
          onFocus={(e) => e.target.select()}
        />
      </div>
      <input
        type="submit"
        value="Definir Presupuesto"
        className="bg-blue-600 hover:bg-blue-700 transition-colors duration-300 cursor-pointer w-full p-2 text-white font-black uppercase rounded-xl disabled:opacity-35 disabled:cursor-not-allowed"
        disabled={isValid}
      />
    </form>
  );
}
