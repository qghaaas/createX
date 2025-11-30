import '../../main.css'
import './Blog.css'
import { Link } from 'react-router-dom'
import mic from './img/mic.svg'
import play from './img/play.svg'
import files from './img/files.svg'
import podcastBG from './img/podcastBG.jpg'
import videoBG from './img/videoBG.jpg'
import articleBG from './img/articleBG.jpg'
import calendar from './img/calendar.svg'
import clock from './img/clock.svg'
import arrow from './img/arrow.svg'



export const bgImages = [
    podcastBG,
    videoBG,
    articleBG
];

export default function Blog() {
    const bgImages = [podcastBG, videoBG, articleBG];
    return (
        <>
            <section className="blog">
                <div className="container">
                    <div className="blog-inner">
                        <div className="main-title main-title_blog">
                            <div>
                                <h6>Our blog</h6>
                                <h2>Latest posts</h2>
                            </div>
                            <Link className='link-redBTN link-redBTN_blog' to="#">Go to blog</Link>
                        </div>

                        <div className="blog-card_block">

                            <div className="blog-card">
                                <div className="blog-card_top"
                                    style={{ backgroundImage: `url(${bgImages[0]})` }}>
                                    <div>
                                        <img src={mic} alt="" />
                                        <span>Podcast</span>
                                    </div>
                                </div>

                                <div className="blog-card_bot">
                                    <ul>
                                        <li><span>Marketing</span></li> |
                                        <li><img src={calendar} alt="" /> <span>September 4, 2020</span></li> |
                                        <li><img src={clock} alt="" /> <span>36 min</span></li>
                                    </ul>

                                    <h3>What is traffic arbitrage and does it really make money?</h3>

                                    <p>Pharetra, ullamcorper iaculis viverra parturient sed id sed. Convallis proin dignissim lacus, purus gravida...</p>

                                    <Link className='blog-link' to="#">Listen <img src={arrow} alt="" /></Link>
                                </div>
                            </div>

                            <div className="blog-card">
                                <div className="blog-card_top"
                                    style={{ backgroundImage: `url(${bgImages[1]})` }}>
                                    <div>
                                        <img src={play} alt="" />
                                        <span>Video</span>
                                    </div>
                                </div>

                                <div className="blog-card_bot">
                                    <ul>
                                        <li><span>Management</span></li> |
                                        <li><img src={calendar} alt="" /> <span>August 25, 2020</span></li> |
                                        <li><img src={clock} alt="" /> <span>45 min</span></li>
                                    </ul>

                                    <h3>What to do and who to talk to if you want to get feedback on the product</h3>

                                    <p>Neque a, senectus consectetur odio in aliquet nec eu. Ultricies ac nibh urna urna sagittis faucibus...</p>

                                    <Link className='blog-link' to="#">Watch <img src={arrow} alt="" /></Link>
                                </div>
                            </div>

                            <div className="blog-card">
                                <div className="blog-card_top"
                                    style={{ backgroundImage: `url(${bgImages[2]})` }}>
                                    <div>
                                        <img src={files} alt="" />
                                        <span>Article</span>
                                    </div>
                                </div>

                                <div className="blog-card_bot">
                                    <ul>
                                        <li><span>Design</span></li> |
                                        <li><img src={calendar} alt="" /> <span>August 8, 2020</span></li>
                                    </ul>

                                    <h3>Should you choose a creative profession if you are attracted to creativity?</h3>

                                    <p>Curabitur nisl tincidunt eros venenatis vestibulum ac placerat. Tortor, viverra sed vulputate ultrices...</p>

                                    <Link className='blog-link' to="#">Read <img src={arrow} alt="" /></Link>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
