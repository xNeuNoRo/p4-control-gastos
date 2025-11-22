import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import { useBudget } from "../hooks/useBudget";
import AmountDisplay from "./AmountDisplay";

// TODO: Agregarle para editar presupuesto
export default function BudgetTracker() {
  const { spentBudget, availableBudget, state, dispatch } = useBudget();

  const percentage = +((spentBudget / state.budget) * 100).toFixed(2);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="flex justify-center">
        <CircularProgressbar
          value={percentage}
          styles={buildStyles({
            pathColor: percentage === 100 ? "#DC2626" : "#3B82F6",
            trailColor: "#F5F5F5",
            textSize: 8,
            textColor: percentage === 100 ? "#DC2626" : "#3B82F6",
          })}
          text={`${percentage}% Gastado`}
        />
      </div>

      <div className="flex flex-col justify-center items-center gap-8">
        <button
          type="button"
          className="bg-pink-600 w-full p-2 text-white uppercase font-bold rounded-xl hover:cursor-pointer"
          onClick={() => dispatch({ type: "reset-app" })}
        >
          Resetear App
        </button>

        <button
          type="button"
          className="bg-blue-600 w-full p-2 text-white uppercase rounded-xl hover:cursor-pointer"
          onClick={() => dispatch({ type: "show-modal", payload: { id: "2" } })}
        >
          Editar Presupuesto
        </button>

        <AmountDisplay label="Presupuesto" amount={state.budget} />
        <AmountDisplay label="Disponible" amount={availableBudget} />
        <AmountDisplay label="Gastado" amount={spentBudget} />
      </div>
    </div>
  );
}
