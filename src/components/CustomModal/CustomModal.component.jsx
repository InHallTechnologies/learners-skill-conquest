"use client"
import { Modal } from '@mui/material';
import React, { useState } from 'react';
import Styles from './CustomModal.module.css';

const CustomModal = ({ children, content }) => {

    const [isOpen, setIsOpen] = useState(false);

    const openModal = () => {
        setIsOpen(true);
    }

    const closeModal = () => {
        setIsOpen(false);
    }

    const modifiedChildren = React.cloneElement(children, {
        onClick: openModal
    })

    return (
        <>
            {modifiedChildren}
            <Modal open={isOpen} onClose={closeModal}>
                <div className={Styles.modalContent} onClick={(e) => closeModal()}>
                    <div onClick={(e) => e.stopPropagation()}>
                        {content}
                    </div>
                </div>
            </Modal >
        </>
    )
}

export default CustomModal