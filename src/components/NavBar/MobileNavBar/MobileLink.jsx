import { NavLink } from "react-router-dom";

export default function MobileLink({ to, children, ...props }) {
  return (
    <li className="link-list__item">
      <NavLink to={to} className="header-nav__links" activeClassName='active' {...props}>
        {children}
      </NavLink>
    </li>
  );
}