"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { LeadForm } from "./LeadForm";

type BookingContextValue = { services: string[]; open: (service?: string) => void };
const BookingContext = createContext<BookingContextValue>({ services: [], open: () => {} });
export const useBooking = () => useContext(BookingContext);

// Модальное окно записи на нативном <dialog>: фокус и Esc работают из коробки
export function BookingProvider({ services, children }: { services: string[]; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (selected !== null) dialog.current?.showModal();
  }, [selected]);

  return (
    <BookingContext.Provider value={{ services, open: (service = "") => setSelected(service) }}>
      {children}
      <dialog
        ref={dialog}
        onClose={() => setSelected(null)}
        className="m-auto w-[min(92vw,28rem)] rounded-3xl p-0 backdrop:bg-ink/50 backdrop:backdrop-blur-sm"
      >
        {selected !== null && (
          <div className="animate-rise p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-extrabold">Запись на приём</h2>
              <button onClick={() => dialog.current?.close()} aria-label="Закрыть" className="text-2xl">×</button>
            </div>
            <LeadForm defaultService={selected} />
          </div>
        )}
      </dialog>
    </BookingContext.Provider>
  );
}

export function BookButton({ service, className = "btn", children = "Записаться" }: { service?: string; className?: string; children?: React.ReactNode }) {
  const { open } = useBooking();
  return <button type="button" className={className} onClick={() => open(service)}>{children}</button>;
}
