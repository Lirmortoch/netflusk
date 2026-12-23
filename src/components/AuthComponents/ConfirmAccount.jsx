import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Loader1 from "../ui/Loaders/Loader1";
import Loading from "../ui/Loading/Loading";
import Modal from "../ui/Modal/Modal";

export default function ConfirmAccount({}) {
  const { request_token } = useParams();
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const approvalUrl = `https://www.themoviedb.org/authenticate/${request_token}?redirect_to=${encodeURIComponent(window.location.origin + '/auth/callback')}`;
    
    const timer = setTimeout(() => {
      window.location.href = approvalUrl;
      setIsOpen(false);
    }, 250);

    return () => {
      clearTimeout(timer);
    }
  }, []);

  return (
    <Modal open={isOpen} modalClassName='loader-modal on-middle content-center' >
      <Loading>
        <Loader1 />
      </Loading>
    </Modal>
  );
}