import { Fragment } from "react";
import {
  DialogPanel,
  Dialog,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { useBudget } from "../hooks/useBudget";
import { modalList } from "../data/modals";

export default function Modal() {
  const { state, dispatch } = useBudget();
  const FormToRender = modalList.find((m) => m.id == state.modalId)?.component;

  return (
    <Transition appear show={state.modal} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-10"
        onClose={() => dispatch({ type: "close-modal" })}
      >
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/75" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-10"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-10"
            >
              <DialogPanel className="w-full max-w-3xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                {FormToRender && <FormToRender />}
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
