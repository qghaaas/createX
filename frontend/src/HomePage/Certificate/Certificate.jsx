import '../../main.css'
import './Certificate.css'
import certificateIMG from './img/certificateIMG.png'
import institutes1 from './img/institutes1.svg'
import institutes2 from './img/institutes2.svg'
import institutes3 from './img/institutes3.svg'


export default function Certificate() {
    return (
        <>
            <section className="certificate">
                <div className="container">
                    <div className="certificate-inner certificate-inner_course">
                        <div className="create-certificate">
                            <div className="main-title main-title_certificate">
                                <h6>Createx Certificate</h6>
                                <h2>Your expertise will be confirmed</h2>
                            </div>

                            <p>We are accredited by international professional organizations and institutes:</p>

                            <div className="certificate-institutes">
                                <img src={institutes1} alt="" />
                                <img src={institutes2} alt="" />
                                <img src={institutes3} alt="" />
                            </div>
                        </div>

                        <img className='certificateIMG certificateIMG_course' src={certificateIMG} alt="" />
                    </div>
                </div>
            </section>
        </>
    )
}