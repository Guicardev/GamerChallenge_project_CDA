import "./Modals.scss";
import React, { useEffect, useRef } from "react";

interface FormData {
    pseudo: string,
    mail: string,
    password: string,
    avatar: File | null,
    profil_public: boolean 
};
type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modals({ isOpen, onClose, children }: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.classList.remove("animate-in");

      //reinitialisation de l'animation a chaque click
      void modalRef.current.offsetHeight;

      modalRef.current.classList.add("animate-in");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className={`modal-overlay ${isOpen ? "open" : ""}`}
      
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
    >
      <div
        className="modal-content"
        ref={modalRef}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Fermer la modale"
        >
          <span className="modal-close__line"></span>
          <span className="modal-close__line"></span>
        </button>
        {children}
      </div>
    </div>
  );
}
