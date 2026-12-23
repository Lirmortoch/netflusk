import { NavLink } from "react-router-dom";

export default function DesktopLink({ to, children, ...props }) {
  return (
    <NavLink to={to} className="header-nav__links" activeClassName='active' {...props}>
      {children}
    </NavLink>
  );
}