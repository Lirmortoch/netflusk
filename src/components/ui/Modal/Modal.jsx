import { createPortal } from "react-dom";
// import useModal from "./useModal";

export default function Modal({ open, children, onClose, modalClassName = '' }) {
  // const { dialog } = useModal(open);
  const modalClass = modalClassName === '' ? 'modal' : `modal ${modalClassName}`;

  return createPortal(
    <div className={modalClass} onClose={onClose}>
      {/* {open ? children : null} */}
      { children }
    </div>, 
    document.getElementById('modal')
  );
}