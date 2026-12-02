import { useState } from 'react';
import styles from './EventModal.module.css';
import { v4 as uuidv4 } from 'uuid';
import Button from '../Button/Button';
import { useModalStatus } from '../../context/useModalStatus';
import type { CalendarEvent } from '../../types/calendarEvent';
import type { ModalState } from '../Events/Events';

interface EventModalProps {
    modalType: 'add' | 'edit';
    onAdd: (event: CalendarEvent) => void;
    onEdit: (id:string, title:string) => void;
    onDelete: (id: string) => void;
    start: Date;
    end: Date;
    event: CalendarEvent | null;
    modal: ModalState;
}

export default function EventModal({ modalType, onAdd, onEdit, onDelete, start, end, event, modal }: EventModalProps) {
    console.log(modal);
    const [title, setTitle] = useState( event?.title ?? '' );
    const trimmedTitle = title.trim();
    const { modalStatus, closeModal } = useModalStatus();
    const displayFormattedDate = start.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
    };
    const handleClickClose = () => {
        closeModal();
    }

    const handleClickAdd = () => {
        setTitle(trimmedTitle);

        onAdd({id: uuidv4(), title: trimmedTitle, start, end});
        
        closeModal();
    }

    const handleClickEdit = () => {
        if( event === null ) return;

        onEdit(event.id, trimmedTitle);
        closeModal();
    }

    const handleClickDelete = () => {
        if( event === null ) return;
        
        onDelete(event.id);
        closeModal();
    }

    return <>
        <div    
            className={`${ modalStatus === true ? 'open' : 'close' } ${styles.bg}`}
        >
            <h3>{ modalType === 'add' ? 'Add a new Event' : 'Edit the event' } on { displayFormattedDate }</h3>
            <div className={styles.inputs}>
                <input 
                    type='text'
                    value={title}
                    onChange={handleTitleChange}
                />
                <Button text={'Cancel'} onClick={handleClickClose} />
                { modalType === 'add' && <Button text={'Add'} onClick={handleClickAdd} className={trimmedTitle === '' ? 'invalid' : ''} disabled={!trimmedTitle} />}
                { modalType === 'edit' && (
                    <>
                        <Button text={'Save'} onClick={handleClickEdit} className={trimmedTitle === '' ? 'invalid' : ''} disabled={!trimmedTitle} />
                        <Button text={'Delete'} onClick={handleClickDelete} className='alert' />    
                    </>
                )}
            </div>
        </div>
    </>
        
    
}