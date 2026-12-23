import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import PageWithSwitcher from "./PageWithSwitcher";

const delay = 5000;

export default function PageInProgressWithRedirect({ title }) {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/');
    }, delay);

    return () => {
      clearTimeout(timer);
    }
  }, []);

  const seconds = delay / 1000;

  return (
    <PageWithSwitcher>
      <h3>'{title}' page still on progress. You will be redirected to home page after {seconds} second{seconds === 1 ? '' : 's'}</h3>
    </PageWithSwitcher>
  );
}