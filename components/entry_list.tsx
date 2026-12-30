import type { ReactNode } from 'react';

export interface Entry {
  id: string;
  name: string;
  text: ReactNode;
}

export function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <div className="xe_entries">
      {entries.map((entry) => (
        <section key={entry.id} id={entry.id} className="xe_entry">
          <h3 className="xe_entry__name">{entry.name}</h3>
          <p className="xe_entry__text">{entry.text}</p>
        </section>
      ))}
    </div>
  );
}
