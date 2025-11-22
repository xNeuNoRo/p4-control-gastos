
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import { useBudget } from "../hooks/useBudget";


export default function ExpenseModal() {
  const { dispatch } = useBudget();

  return (
    <>
      <div className="fixed right-5 bottom-5 flex items-center justify-center">
        <button
          type="button"
          onClick={() => dispatch({ type: "show-modal", payload: { id: "1" } })}
        >
          <PlusCircleIcon className="w-16 h-16 text-blue-600 rounded-full hover:cursor-pointer hover:scale-110 transition-transform duration-300" />
        </button>
      </div>
    </>
  );
}
