import type { CalendarEvent } from "./calendarEvent";

  export type ModalState =
  | { type: 'add'; start: Date; end: Date }
  | { type: 'edit'; event: CalendarEvent };