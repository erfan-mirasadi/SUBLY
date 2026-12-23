import { FaInfoCircle } from "react-icons/fa";

export default function PlanNotes({ plans }) {
  // Several plans usually share the same conditions; each one is listed once.
  const notes = [...new Set(plans.flatMap((plan) => plan.notes))];
  if (notes.length === 0) return null;

  return (
    <section className="mx-auto mb-16 max-w-[77.5rem] px-5 font-vazirmatn md:px-10 lg:px-15 xl:max-w-[87.5rem]">
      <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold">
        <FaInfoCircle aria-hidden className="text-xl text-blue-400" />
        پیش از خرید بدانید
      </h2>
      <ul className="space-y-3 rounded-2xl border border-gray-700/50 bg-gray-800/30 p-6 leading-8 text-gray-300">
        {notes.map((note) => (
          <li key={note} className="flex items-start gap-3">
            <span aria-hidden className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
            {note}
          </li>
        ))}
      </ul>
    </section>
  );
}
