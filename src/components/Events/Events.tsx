import { useEffect, useState } from 'react'
import { Calendar, dateFnsLocalizer, type SlotInfo } from 'react-big-calendar';
import { format } from "date-fns/format";
import { parse } from "date-fns/parse";
import { startOfWeek } from "date-fns/startOfWeek";
import { getDay } from "date-fns/getDay";
import "react-big-calendar/lib/css/react-big-calendar.css";

import EventModal from '../EventModal/EventModal';
import styles from './Events.module.css';
import { useModalStatus } from '../../context/useModalStatus';
import type { CalendarEvent } from '../../types/calendarEvent';
import { enUS } from 'date-fns/locale';

const locales = {
    "en-US": enUS
  }
  
  const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales
  });
  
  export type ModalState =
  | { type: 'add'; start: Date; end: Date }
  | { type: 'edit'; event: CalendarEvent };

export default function Events() {
  const { openModal } = useModalStatus();
  const [modal, setModal] = useState<ModalState | null>(null);
  const [date, setDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>(readEventsFromLocalStorage);
  const [startDatePicker, setStartDatePicker] = useState(new Date());
  const [endDatePicker, setEndDatePicker] = useState(new Date());

  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const modalType = selectedEvent ? 'edit' : 'add';

  useEffect( () => {
    
    try {
      localStorage.setItem('events', JSON.stringify(events));

    } catch(error) {
      console.error('Failed to save events', error);
    }
  }, [events] )

  const handleSelect = (slotInfo: SlotInfo) => {
    setModal({ type: 'add', start: slotInfo.start, end: slotInfo.end })
    setSelectedEvent(null);
    setStartDatePicker(slotInfo.start);
    setEndDatePicker(slotInfo.end);
    openModal();
  }

  const handleSelectEvent = (e: CalendarEvent) => {
    setStartDatePicker(e.start);
    setModal({ type: 'edit', event: e })
    setSelectedEvent(e);
    openModal();
  };

  const onAdd = (eModal: CalendarEvent) => { 
    setEvents((prev) => [...prev, eModal]);
  }

  const onEdit = (id: string, newTitle: string) => {
    setEvents( (prev) => prev.map(e => e.id === id ? { ...e, title: newTitle } : e) )
  }

  const onDelete = (id: string) => {
    setEvents( (prev) => prev.filter(e => e.id !== id))
  }

  return (
    <div className={styles.calendar}>
        <h2>Calendar</h2>
        
        <Calendar
            views={["month"]}
            selectable
            localizer={localizer}
            events={events} 
            startAccessor="start"
            endAccessor="end"
            style={{ height: 700 }}
            onSelectSlot={handleSelect}
            onSelectEvent={handleSelectEvent}
            date={date}
            onNavigate={setDate}
        />
        {
          modal &&
          <EventModal
            modalType={modalType}
            onAdd={onAdd}
            onEdit={onEdit}
            onDelete={onDelete}
            start={startDatePicker}
            end={endDatePicker}
            event={selectedEvent}
            modal={modal}
          />
        }
    </div>
    
  )
}

function readEventsFromLocalStorage(): CalendarEvent[] {
  const storedEvents = localStorage.getItem('events');
  if ( storedEvents === null ) return [];

  try {
    const parsed = JSON.parse(storedEvents, (key, value) =>
     key === 'start' || key === 'end' ? new Date(value) : value
    );
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
    
}
