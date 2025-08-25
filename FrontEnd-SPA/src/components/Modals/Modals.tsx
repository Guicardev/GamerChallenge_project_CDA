import "./Modals.scss";
import React, { useEffect, useRef, useState } from "react";

interface FormData {
  pseudo: string;
  email: string;
  password: string;
  avatar: File | null;
  public: boolean;
}

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export default function Modals({ isOpen, onClose, children }: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);

  useEffect(() => {
    if (isOpen && modalRef.current) {
      // Réinitialise l'état de l'animation
      setShouldAnimate(false);

      // Force un re-rendu pour appliquer l'état initial
      setTimeout(() => {
        if (modalRef.current) {
          modalRef.current.style.transform = "scale(0.5)";
          modalRef.current.style.opacity = "0";
          setShouldAnimate(true);
        }
      }, 10);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className={`modal-overlay ${isOpen ? "open" : ""}`}
      /*onClick={onClose} */
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
    >
      <div
        className={`modal-content ${shouldAnimate ? "animate" : ""}`}
        ref={modalRef}
        style={{
          transform: shouldAnimate ? "scale(1)" : "scale(0.5)",
          opacity: shouldAnimate ? 1 : 0,
          transition: "transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.3s ease-in-out",
        }}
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
