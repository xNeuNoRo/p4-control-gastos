import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { categories } from "../data/categories";
import DatePicker from "react-date-picker";
import "react-calendar/dist/Calendar.css";
import "react-date-picker/dist/DatePicker.css";
import type { DraftExpense, Value } from "../types";
import ErrorMessage from "./ErrorMessage";
import { useBudget } from "../hooks/useBudget";

export default function ExpenseForm() {
  const initialExpense = {
    amount: 0,
    expenseName: "",
    category: "",
    date: new Date(),
  };

  const [expense, setExpense] = useState<DraftExpense>(initialExpense);
  const [previousAmount, setPreviousAmount] = useState(0);
  const [error, setError] = useState("");
  const { availableBudget, state, dispatch } = useBudget();

  useEffect(() => {
    if (state.editingId) {
      const editingExpense = state.expenses.find(
        (exp) => exp.id === state.editingId
      )!;

      setExpense(editingExpense);
      setPreviousAmount(editingExpense.amount);
    }
  }, [state.editingId, state.expenses]);

  const { amount, expenseName, category, date } = expense;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    const isNumberField = ["amount"].includes(name);

    setExpense({
      ...expense,
      [name]: isNumberField ? (value === "" ? "" : +value) : value,
    });
  };

  const handleChangeDate = (val: Value) => {
    setExpense({ ...expense, date: val });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // validar que no haya campos vacios
    if (Object.values(expense).some(val => val === "" || val === null)) {
      setError("Todos los campos son obligatorios!");
      return;
    }

    // validar que no se pase del presupuesto
    if (expense.amount - previousAmount > availableBudget) {
      setError("El gasto se sale del presupuesto asignado!");
      return;
    }

    // Si hay error, removerlo
    if (error) setError("");

    // Agregar un nuevo gasto
    if (state.editingId)
      dispatch({
        type: "update-expense",
        payload: { editExpense: { id: state.editingId, ...expense } },
      });
    else dispatch({ type: "add-expense", payload: { newExpense: expense } });

    // Reiniciar el state
    setExpense(initialExpense);
    setPreviousAmount(0);
  };

  const titleValue = state.editingId ? "Editando Gasto" : "Nuevo Gasto";
  const submitValue = state.editingId ? "Actualizar gasto" : "Registrar gasto";

  return (
    <form className="space-y-5" onSubmit={(e) => handleSubmit(e)}>
      <legend className="uppercase text-center text-2xl font-black border-b-4 border-blue-500 py-2 ">
        {titleValue}
      </legend>

      {error && <ErrorMessage>{error}</ErrorMessage>}

      <div className="flex flex-col gap-2">
        <label htmlFor="expenseName" className="text-xl">
          Nombre Gasto:
        </label>
        <input
          type="text"
          id="expenseName"
          placeholder="Añade el nombre del gasto"
          className="bg-slate-100 border-2 border-slate-400 rounded-xl p-2"
          name="expenseName"
          value={expenseName}
          onChange={handleChange}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="amount" className="text-xl">
          Cantidad:
        </label>
        <input
          type="number"
          id="amount"
          placeholder="Añade la cantidad del gasto. Ej: 300"
          className="bg-slate-100 border-2 border-slate-400 rounded-xl p-2"
          name="amount"
          value={amount}
          onChange={handleChange}
          onFocus={(e) => e.target.select()}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="category" className="text-xl">
          Categoria:
        </label>
        <select
          id="category"
          className="bg-slate-100 border-2 border-slate-400 rounded-xl p-2"
          name="category"
          value={category}
          onChange={handleChange}
        >
          <option value="">-- Seleccione --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="amount" className="text-xl">
          Fecha Gasto:
        </label>
        <DatePicker
          value={date}
          className="bg-slate-100 p-2 border-0"
          onChange={(val) => handleChangeDate(val)}
        />
      </div>

      <input
        type="submit"
        className="bg-blue-600 cursor-pointer w-full p-2 text-white uppercase font-bold rounded-xl"
        value={submitValue}
      />
    </form>
  );
}
