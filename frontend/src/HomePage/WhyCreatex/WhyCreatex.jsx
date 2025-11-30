import '../../main.css'
import './WhyCreatex.css'
import { Link } from 'react-router-dom'
import WhyMainImg from './img/WhyMainImg.png'
import checkboxIcon from './img/checkboxIcon.svg'



export default function WhyCreatex() {
    return (
        <>
            <section className="whycreatex">
                <div className="container">
                    <div className="whycreatex-inner">
                        <img src={WhyMainImg} alt="" />
                        <div className="whycreatex-content">
                            <div className='main-title main-title-whycreate'>
                                <h6>Who we are</h6>
                                <h2>Why Createx?</h2>
                            </div>
                            <div className='whycreatex-list'>
                                <ul className='whycreatex-list_item'>
                                    <li>
                                        <img src={checkboxIcon} alt="" />
                                        <p>A fermentum in morbi pretium aliquam adipiscing donec tempus.</p>
                                    </li>
                                    <li>
                                        <img src={checkboxIcon} alt="" />
                                        <p>Vulputate placerat amet pulvinar lorem nisl.</p>
                                    </li>
                                    <li>
                                        <img src={checkboxIcon} alt="" />
                                        <p>Consequat feugiat habitant gravida quisque elit bibendum id adipiscing sed.</p>
                                    </li>
                                    <li>
                                        <img src={checkboxIcon} alt="" />
                                        <p>Etiam duis lobortis in fames ultrices commodo nibh.</p>
                                    </li>
                                    <li>
                                        <img src={checkboxIcon} alt="" />
                                        <p>Tincidunt sagittis neque sem ac eget.</p>
                                    </li>
                                    <li>
                                        <img src={checkboxIcon} alt="" />
                                        <p>Ultricies amet justo et eget quisque purus vulputate dapibus tortor.</p>
                                    </li>
                                </ul>

                            </div>
                            <Link className='link-redBTN link-redBTN-whycreatex' to="#">More about us</Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}