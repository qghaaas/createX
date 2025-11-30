import { useEffect, useState } from "react"
import '../../main.css'
import './RegisterCourse.css'
import { RenderTestimonials } from '../../HomePage/MeetTeam/MeetTeam'
import registercourseIMG from './img/registercourseIMG.png'



export default function RegisterCourse() {
    const [reviews, setReviews] = useState([])
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        async function getReviews() {
            try {
                const res = await fetch("http://localhost:3010/api/reviews")
                const data = await res.json()
                setReviews(data)
            } catch (err) {
                console.log("Error loading reviews:", err)
            }
        }
        getReviews()
    }, [])

    return (
        <section className="registercourse">
            <RenderTestimonials
                reviews={reviews}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
                withBackground={false}
            />

            <div className="container">
                <div className="registercourse-inner">
                    <img src={registercourseIMG} alt="" />

                    <div className="registercourse-m_content">
                        <div className="main-title main-title_registercourse">
                            <h6>Leave a request now and get 20% off!</h6>
                            <h2>Register for the course</h2>
                        </div>

                        <form className="registercourse-form">
                            <div className="registercourse-form_group">
                                <label htmlFor="fullName">Full Name</label>
                                <input
                                    id="fullName" type="text" placeholder="Your full name"
                                />
                            </div>

                            <div className="registercourse-form_group">
                                <label htmlFor="email">Email</label>
                                <input
                                    id="email" type="email" placeholder="Your working email"
                                />
                            </div>

                            <div className="registercourse-form_group">
                                <label htmlFor="phone">Phone</label>
                                <input
                                    id="phone" type="text" placeholder="Your phone number" />
                            </div>

                            <button className="link-redBTN link-redBTN_registercourse">
                                Join the course
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
