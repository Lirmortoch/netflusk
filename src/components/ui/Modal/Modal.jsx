import { createPortal } from "react-dom";

export default function Modal({ open, children, modalClassName = '' }) {
  const modalClass = modalClassName === '' ? 'modal' : `modal ${modalClassName}`;

  return createPortal(
    <div className={modalClass} >
      {open ? children : null}
    </div>, 
    document.getElementById('modal')
  );
}