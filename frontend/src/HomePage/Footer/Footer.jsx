import '../../main.css'
import './Footer.css'
import logoFooter from './img/logoFooter.svg'
import facebook from './img/facebook.svg'
import twitter from './img/twitter.svg'
import YouTube from './img/YouTube.svg'
import telegram from './img/telegram.svg'
import instagram from './img/instagram.svg'
import inIcon from './img/inIcon.svg'
import iPhone from './img/iPhone.svg'
import mail from './img/mail.svg'
import arrow from './img/arrow.svg'
import heart from './img/Heart.svg'
import { Link } from "react-router-dom";


export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-inner">

                    <div className="footer-col footer-about">
                        <Link className='logoFooter' to="#"><img src={logoFooter} alt="" /></Link>

                        <p>
                            Createx Online School is a leader in online studying. We have lots of courses and programs from the main market experts. We provide relevant approaches to online learning, internships and employment in the largest companies in the country.
                        </p>

                        <ul className="footer-socials">
                            <li><Link to="#"><img src={facebook} alt="" /></Link></li>
                            <li><Link to="#"><img src={twitter} alt="" /></Link></li>
                            <li><Link to="#"><img src={YouTube} alt="" /></Link></li>
                            <li><Link to="#"><img src={telegram} alt="" /></Link></li>
                            <li><Link to="#"><img src={instagram} alt="" /></Link></li>
                            <li><Link to="#"><img src={inIcon} alt="" /></Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Site map</h4>
                        <ul className="footer-menu">
                            <li><Link to="#">About Us</Link></li>
                            <li><Link to="#">Courses</Link></li>
                            <li><Link to="#">Events</Link></li>
                            <li><Link to="#">Blog</Link></li>
                            <li><Link to="#">Contacts</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Courses</h4>
                        <ul className="footer-menu">
                            <li><Link to="#">Marketing</Link></li>
                            <li><Link to="#">Management</Link></li>
                            <li><Link to="#">HR & Recruiting</Link></li>
                            <li><Link to="#">Design</Link></li>
                            <li><Link to="#">Development</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Contact us</h4>
                        <ul className="footer-menu footer-contact">
                            <li>
                                <img src={iPhone} alt="" />
                                <Link to="#">(405) 555-0128</Link>
                            </li>
                            <li>
                                <img src={mail} alt="" />
                                <Link to="#">hello@createx.com</Link>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-col footer-subscribe">
                        <h4>Sign up to our newsletter</h4>

                        <form className="footer_subscribe-form">
                            <input
                                type="email"
                                placeholder="Email address"
                            />
                            <button type="submit">
                                <img src={arrow} alt="" />
                            </button>
                        </form>

                        <p>
                            *Subscribe to our newsletter to receive communications
                            and early updates from Createx SEO Agency.
                        </p>
                    </div>

                </div>
            </div>
            <div className="footer-bottom">
                <p>© All rights reserved. Made with <img src={heart} alt="" /> by Createx Studio</p>
                <button
                    className="go-top"
                    onClick={() => {
                        window.scrollTo({
                            top: 0,
                            behavior: "smooth"
                        });
                    }}
                >
                    Go to top
                </button>
            </div>
        </footer>
    );
}