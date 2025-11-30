import '../../main.css'
import './Header.css'
import { Link } from 'react-router-dom'
import headerContent from './img/headerContent.png'
import playBtn from './img/playBtn.svg'
import NavMenu from '../NavMenu/NavMenu'



export default function Header() {
    return (
        <>
            <header className="header">

                <NavMenu />

                <div className="container">
                    <div className="header-inner">

                        <div className="header-main">
                            <div className="header-main_content">
                                <div className='playBtn_item'>
                                    <button className="playBtn">
                                        <img src={playBtn} alt="" />
                                    </button>
                                    <p>Play showreel</p>
                                </div>
                                <div className='header-text'>
                                    <h1>Enjoy studying
                                        with Createx Online Courses</h1>
                                </div>
                                <div className="header-link_text">
                                    <Link className='link-redBorder link-redBorder-explore' to="#">About us</Link>
                                    <Link className='link-redBTN link-redBTN_explore' to="#">Explore courses</Link>
                                </div>
                            </div>
                            <img className='headerContentImg' src={headerContent} alt="" />
                        </div>

                        <div className="header-bot">
                            <ul className='header-bot_inner'>
                                <li>
                                    <h2>1200</h2>
                                    <p>Students graduated</p>
                                </li>
                                <div className="hea-b_circle"></div>
                                <li>
                                    <h2>84</h2>
                                    <p>Completed courses</p>
                                </li>
                                <div className="hea-b_circle"></div>
                                <li>
                                    <h2>16</h2>
                                    <p>Qualified tutors</p>
                                </li>
                                <div className="hea-b_circle"></div>
                                <li>
                                    <h2>5</h2>
                                    <p>Years of experience</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}