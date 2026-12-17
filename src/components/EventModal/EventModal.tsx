import { useEffect, useState } from 'react';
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

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            
            if (e.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        // Clean up the listener when the modal closes or unmounts
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    const [title, setTitle] = useState( modal.type === 'edit' ? modal.event.title : '' );
    const trimmedTitle = title.trim();
    const displayDate = modal.type === 'add' ? modal.start : modal.event.start;
    const displayFormattedDate = displayDate.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
    const [confirmingDelete, setConfirmingDelete] = useState<boolean>(false);

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(e.target.value);
    };

    const handleClickDelete = () => {
        if( modal.type === 'edit' ) {
            onDelete(modal.event.id);
        }
        
        onClose();
    }

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!trimmedTitle) return;
        if (modal.type === 'add') {
            onAdd({id: uuidv4(), title: trimmedTitle, start: modal.start, end: modal.end});
        } else if( modal.type === 'edit' ) {
            onEdit(modal.event.id, trimmedTitle);
        }

        onClose();
    }

    return <>
        <div    
            className={`open ${styles.bg}`}
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="modal-title"
        >   
            {
                confirmingDelete ?
                <h3 id='modal-title' className={`${styles.modal_title}`}>Delete this event?</h3> :
                <h3
                    id='modal-title'
                    className={`${styles.modal_title}`}
                >{ modal.type === 'add' ? 'Add a new Event' : 'Edit the event' } on { displayFormattedDate }</h3>
            }
            <form className={`${styles.event_modal_form}`} onSubmit={handleSubmit}>
            {
                confirmingDelete ? 
                <div>
                    <p>
                        <span className='text-white'>
                            {
                                modal.type === 'edit' && modal.event.title
                            }
                        </span> will be permanently removed.
                    </p>
                </div> :
                
                    <input 
                        type='text'
                        value={title}
                        onChange={handleTitleChange}
                        autoFocus
                        aria-label="Event title"
                    />
            }
                    <div className={`${styles.button_wrapper}`}>
                        
                    
                    {
                    confirmingDelete ? (
                        <>
                        <Button 
                        text={'Keep event'} 
                        onClick={
                            () => {
                                setConfirmingDelete(false);
                            }
                        } 
                        type="button" 
                        />
                            <Button text={'Delete'} onClick={handleClickDelete} className='alert' type="button" />
                        </>
                    ) :
                    <>
                    <Button 
                        text={'Cancel'} 
                        onClick={
                            () => {
                                onClose();
                                setConfirmingDelete(false);
                            }
                        } 
                        type="button" 
                        />
                    { 
                        modal.type === 'add' && 
                        <Button 
                        text={'Add'}
                        className={trimmedTitle === '' ? 'invalid' : ''} 
                        disabled={!trimmedTitle} 
                        type="submit"
                        />
                    }
                    { modal.type === 'edit' && (
                        <>
                            <Button
                                text={'Save'}
                                className={trimmedTitle === '' ? 'invalid' : ''} 
                                disabled={!trimmedTitle} 
                                type="submit" 
                                />
                            <Button text={'Delete'} onClick={() => setConfirmingDelete(true)} className='alert' type="button" />    
                        </>
                    )}
                    </>
                }
                    </div>
                
            
                </form>
            
        </div>
    </>
        
    
}