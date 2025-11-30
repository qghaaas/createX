import '../../main.css'
import './Subscribe.css'
import subscribeBG from './img/subscribeBG.png'


export default function Subscribe() {
    return (
        <>
            <section className="subscribe">
                <div className="container">
                    <div className="subscribe-inner">
                        <div className="main-title main-title-subscribe">
                            <h6>Don’t miss anything</h6>
                            <h2>Subscribe to the Createx School announcements</h2>
                        </div>

                        <div className="subscribe-form">
                            <input
                                type="email"
                                placeholder="Your working email" />
                            <button className='link-redBTN link-redBTN-subscribe'>Subscribe</button>
                        </div>
                    </div>

                    <div className='subscribeBG'>
                        <img src={subscribeBG} alt="" />
                        <img src={subscribeBG} alt="" />
                    </div>
                </div>
            </section>
        </>
    )
}