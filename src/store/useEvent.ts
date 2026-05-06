import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Event {
  id: string;
  namaEvent: string;
  kategori?: string;
  pembicara: string;
  tanggal: string;
  jam: string;
}

interface EventState {
  events: Event[];
  addEvent: (data: Omit<Event, "id">) => void;
  deleteEvent: (id: string) => void;
}

export const useEventStore = create<EventState>()(
  persist(
    (set) => ({
      events: [],
      addEvent: (data) =>
        set((state) => ({
          events: [...state.events, { ...data, id: Date.now().toString() }],
        })),
      deleteEvent: (id) =>
        set((state) => ({
          events: state.events.filter((e) => e.id !== id),
        })),
    }),
    { name: "event-storage" }
  )
);