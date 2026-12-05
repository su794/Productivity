import { useState } from 'react';
import styles from './EventModal.module.css';
import { v4 as uuidv4 } from 'uuid';
import Button from '../Button/Button';
import type { CalendarEvent } from '../../types/calendarEvent';
import type { ModalState } from '../../types/modalState';

interface EventModalProps {
    onAdd: (event: CalendarEvent) => void;
    onEdit: (id:string, title:string) => void;
    onDelete: (id: string) => void;
    onClose: () => void;
    modal: ModalState;
}

export default function EventModal({ onAdd, onEdit, onDelete, onClose, modal }: EventModalProps) {
    const [title, setTitle] = useState( modal.type === 'edit' ? modal.event.title : '' );
    const trimmedTitle = title.trim();
    const displayDate = modal.type === 'add' ? modal.start : modal.event.start;
    const displayFormattedDate = displayDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
    };
    const handleClickClose = () => {
        onClose();
    }

    const handleClickAdd = () => {
        if( modal.type === 'add' ) {
            onAdd({id: uuidv4(), title: trimmedTitle, start: modal.start, end: modal.end});
        }
        
        onClose();
    }

    const handleClickEdit = () => {
        if( modal.type === 'edit' ) {
            onEdit(modal.event.id, trimmedTitle);
        }
        
        onClose();
    }

    const handleClickDelete = () => {
        if( modal.type === 'edit' ) {
            onDelete(modal.event.id);
        }
        
        onClose();
    }

    return <>
        <div    
            className={`${ modal.type ? 'open' : 'close' } ${styles.bg}`}
        >
            <h3>{ modal.type === 'add' ? 'Add a new Event' : 'Edit the event' } on { displayFormattedDate }</h3>
            <div className={styles.inputs}>
                <input 
                    type='text'
                    value={title}
                    onChange={handleTitleChange}
                />
                <Button text={'Cancel'} onClick={handleClickClose} />
                { modal.type === 'add' && <Button text={'Add'} onClick={handleClickAdd} className={trimmedTitle === '' ? 'invalid' : ''} disabled={!trimmedTitle} />}
                { modal.type === 'edit' && (
                    <>
                        <Button text={'Save'} onClick={handleClickEdit} className={trimmedTitle === '' ? 'invalid' : ''} disabled={!trimmedTitle} />
                        <Button text={'Delete'} onClick={handleClickDelete} className='alert' />    
                    </>
                )}
            </div>
        </div>
    </>
        
    
}