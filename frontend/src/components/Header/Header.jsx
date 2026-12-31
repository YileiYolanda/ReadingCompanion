import { NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
    return (
        <header className="header">
            <h1 className="logo">Reading Companion</h1>

            <nav className="header-nav" aria-label="Main navigation">
                <NavLink to="/" end>
                    Home
                </NavLink>

                <NavLink to="/library">
                    My Library
                </NavLink>
                <NavLink to="/statistics">Statistics</NavLink>
            </nav>
        </header>
    );
}

export default Header;
