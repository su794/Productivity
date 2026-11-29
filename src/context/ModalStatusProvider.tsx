import { useState } from "react";
import { ModalStatusContext, type ModalStatusProviderProps } from "./ModalStatusContext";

export function ModalStatusProvider({ children }: ModalStatusProviderProps) {
    const [modalStatus, setModalStatus] = useState(false);

    const openModal = () => {
        document.documentElement.classList.add("modal-open");
        setModalStatus( true );
    }

    const closeModal = () => {
        document.documentElement.classList.remove('modal-open');
        setModalStatus( false );
    }

    return (
        <ModalStatusContext.Provider value={{modalStatus, openModal, closeModal}}>
            {children}
        </ModalStatusContext.Provider>
    )
}