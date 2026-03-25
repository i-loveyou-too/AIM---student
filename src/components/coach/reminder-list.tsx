import type { ReminderItem } from "@/lib/mock-data/coach";
import { ReminderCard } from "@/components/coach/reminder-card";

interface Props {
  reminders: ReminderItem[];
}

export function ReminderList({ reminders }: Props) {
  if (reminders.length === 0) return null;

  return (
    <section>
      <p className="mb-2.5 px-1 text-[10px] font-bold tracking-widest text-[#94a3b8]">
        REMINDERS
      </p>
      <div className="space-y-2.5">
        {reminders.map((item) => (
          <ReminderCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
