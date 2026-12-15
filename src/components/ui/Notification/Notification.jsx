import { useEffect } from "react";

const TIMER = 5000;

export default function Notification({ title, message, type, closeNotification }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      closeNotification();
    }, TIMER);

    return () => {
      clearTimeout(timer);
    }
  }, [closeNotification])
  
  return (
    <div className={`notification ${type}`}>
      <h2>{title}</h2>
      {message.split('\n').map((item, i) => <p key={i + item.slice(0,2)}>{item}</p>)}

      <div className="modal-actions"><button className="text-button" onClick={closeNotification}>OK</button></div>
    </div>
  );
}