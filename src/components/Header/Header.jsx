import NavBar from "../NavBar/NavBar.jsx";
import Toolbar from "../Toolbar/Toolbar.jsx";

export default function Header({}) {
  return (
    <header className="header">
      <div className="header__logo logo">
        <h1>
          <span>Net</span>
          <span>flux</span>
        </h1>
      </div>

      <NavBar />

      <Toolbar />
    </header>
  )
}