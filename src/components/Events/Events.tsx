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
import type { ModalState } from '../../types/modalState';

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

export default function Events() {
  const { openModal, closeModal } = useModalStatus();
  const [modal, setModal] = useState<ModalState | null>(null);
  const [date, setDate] = useState(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>(readEventsFromLocalStorage);

  useEffect( () => {
    
    try {
      localStorage.setItem('events', JSON.stringify(events));

    } catch(error) {
      console.error('Failed to save events', error);
    }
  }, [events] )

  const handleSelect = (slotInfo: SlotInfo) => {
    setModal({ type: 'add', start: slotInfo.start, end: slotInfo.end })
    openModal();
  }

  const handleSelectEvent = (e: CalendarEvent) => {
    setModal({ type: 'edit', event: e })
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

  const onClose = () => {
    setModal(null);
    closeModal();
  }

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // 클릭한 대상(target)과 이벤트가 바인딩된 배경(currentTarget)이 같을 때만 닫기
    
    if (e.target === e.currentTarget) {
      setModal(null);
      closeModal();
    }
  };

  return (
    <>
    <div className={styles.calendar} >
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
    </div>
    {
      modal &&
      <>
      <div 
        className={styles.backdrop} 
        onClick={handleBackdropClick}
        aria-hidden="true"
      ></div>
      <EventModal
        modal={modal}
        onAdd={onAdd}
        onEdit={onEdit}
        onDelete={onDelete}
        onClose={onClose}  
        />
      </>
    }
    </>
    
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
