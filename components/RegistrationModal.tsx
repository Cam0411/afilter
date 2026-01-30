
import React from 'react';
import RegistrationForm from './RegistrationForm';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const RegistrationModal: React.FC<ModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50 transition-opacity duration-300"
            onClick={onClose}
        >
            <div 
                className="relative"
                onClick={(e) => e.stopPropagation()} // Prevent modal from closing when clicking inside
            >
                <button
                    onClick={onClose}
                    className="absolute -top-4 -right-4 z-10 bg-white/20 text-white rounded-full p-2 hover:bg-white/30 transition-colors"
                    aria-label="Close registration form"
                >
                   <CloseIcon />
                </button>
                <RegistrationForm />
            </div>
        </div>
    );
};

export default RegistrationModal;
