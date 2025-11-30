import '../../main.css'
import './NavMenu.css'
import { NavLink, Link } from 'react-router-dom'
import logo from './img/logo.svg'
import LogRegIcon from './img/LogRegIcon.svg'

export default function NavMenu() {
    return (
        <div className='container'>
            <nav className='header-nav header-nav_Courses'>
                <Link to="/"><img className='logoNav' src={logo} alt="" /></Link>

                <ul className='header-nav_item'>
                    <li>
                        <NavLink to="/About-Us" className={({ isActive }) => isActive ? "active-nav" : ""}>
                            About Us
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/Courses" className={({ isActive }) => isActive ? "active-nav" : ""}>
                            Courses
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/Events" className={({ isActive }) => isActive ? "active-nav" : ""}>
                            Events
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/Blog" className={({ isActive }) => isActive ? "active-nav" : ""}>
                            Blog
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/Contacts" className={({ isActive }) => isActive ? "active-nav" : ""}>
                            Contacts
                        </NavLink>
                    </li>
                </ul>

                <div className='header-nav_btn'>
                    <Link className='link-redBTN link-redBTN-nav' to="/Get-consultation">
                        Get consultation
                    </Link>

                    <div>
                        <img src={LogRegIcon} alt="" />
                        <Link to="/Log-Reg">Log in / Register</Link>
                    </div>
                </div>
            </nav>
        </div>
    )
}


