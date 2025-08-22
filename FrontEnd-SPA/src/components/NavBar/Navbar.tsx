import { useState } from "react"
import './Navbar.scss';

export default function Navbar() {
    const [isActive, setIsActive] = useState(false);

    const toggleMenu = () => {
        setIsActive(!isActive);
    };

    return (

        <nav className="header__nav">
            <div
                className={`navbar__burger ${isActive ? 'active' : ''}`}
                onClick={toggleMenu}
            >
                <span className="burger__line"></span>
                <span className="burger__line"></span>
                <span className="burger__line"></span>
            </div>
            <ul className={`navbar__menu ${isActive ? 'active' : ''}`}>
                <li className="menu__item"><a href="#" className="menu__link">Actu</a></li>
                <li className="menu__item"><a href="#" className="menu__link">Jeux</a></li>
                <li className="menu__item"><a href="#" className="menu__link">Tendance</a></li>
                <li className="menu__item"><a href="#" className="menu__link">À propos</a></li>
            </ul>
        </nav>
    )
}