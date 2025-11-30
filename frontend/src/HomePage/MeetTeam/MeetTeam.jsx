import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import '../../main.css'
import './MeetTeam.css'
import facebook from './img/facebook.svg'
import instagram from './img/instagram.svg'
import inIcon from './img/inIcon.svg'
import swiperBTN from './img/swiperBTN.svg'
import braces from './img/braces.svg'



export default function MeetTeam({ showTestimonials = true }) {
    const [reviews, setReviews] = useState([])
    const [cards, setCards] = useState([])
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        async function getCards() {
            try {
                const res = await fetch("http://localhost:3010/api/cards")
                const data = await res.json()
                setCards(data)
            } catch (err) {
                console.log("Error loading cards:", err)
            }
        }
        getCards()
    }, [])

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
        <section className="meetteam_testimonials">
            <div className="container">
                <div className="meetteam-inner">

                    <div className="main-title main-title_meetteam">
                        <h6>Best tutors are all here</h6>
                        <h2>Meet our team</h2>
                    </div>

                    <div className="meetteam-swiper">

                        <div className="meetteam-swip_slide">
                            <button className='swiper-prev_btn'><img src={swiperBTN} alt="" /></button>
                            <button className='swiper-next_btn'><img src={swiperBTN} alt="" /></button>
                        </div>

                        <Swiper
                            modules={[Navigation]}
                            slidesPerView={4}
                            spaceBetween={20}
                            navigation={{
                                nextEl: ".swiper-next_btn",
                                prevEl: ".swiper-prev_btn"
                            }}
                            className="meetteam-card_block"
                        >
                            {cards.slice().reverse().map(card => (
                                <SwiperSlide key={card.id}>
                                    <div className="meetteam-card">

                                        <div
                                            className="meetteam-card_top"
                                            style={{ backgroundImage: `url(${card.photo_url})` }}
                                        >
                                            <div className="meetteam-card_cosial">
                                                <Link to="#"><img src={facebook} alt="" /></Link>
                                                <Link to="#"><img src={instagram} alt="" /></Link>
                                                <Link to="#"><img src={inIcon} alt="" /></Link>
                                            </div>
                                        </div>

                                        <div className="meetteam-card_bot">
                                            <p>{card.team_name}</p>
                                            <span>{card.job_title}</span>
                                        </div>

                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                    </div>
                </div>

                {showTestimonials && (
                    <RenderTestimonials
                        reviews={reviews}
                        activeIndex={activeIndex}
                        setActiveIndex={setActiveIndex}
                    />
                )}

            </div>
        </section>
    )
}





export function RenderTestimonials({ reviews, activeIndex, setActiveIndex, withBackground = false }) {
    return (
        <div className={withBackground ? "testimonials-bg_Courses" : ""}>
            <div className="container">
                <div className="testimonials-inner">
                    <div className="main-title main-title_testimonials">
                        <h6>TESTIMONIALS</h6>
                        <h2>What our students say</h2>
                    </div>
                    <div className="testimonials-card_block">
                        <div className="meetteam-swip_slide testimonials-swip_slide">
                            <div>
                                <button className='swiper-prev_btn_review'>
                                    <img src={swiperBTN} alt="" />
                                </button>
                            </div>
                        </div>
                        <Swiper
                            modules={[Navigation]}
                            slidesPerView={1}
                            spaceBetween={20}
                            navigation={{
                                nextEl: ".swiper-next_btn_review",
                                prevEl: ".swiper-prev_btn_review"
                            }}
                            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                            className="testimonials-swiper"
                        >
                            {reviews.map(review => (
                                <SwiperSlide key={review.id}>
                                    <div className="testimonials-card">
                                        <img className="testimonials-braces" src={braces} alt="" />
                                        <div className="testimonials-card_inner">
                                            <p>{review.review_text}</p>
                                            <div className="testimonials-card_user">
                                                <img src={review.avatar_url} alt="" />
                                                <div>
                                                    <p>{review.reviewer_name}</p>
                                                    <span>{review.position}, {review.course}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <div className="meetteam-swip_slide testimonials-swip_slide">
                            <div>
                                <button className='swiper-next_btn_review'>
                                    <img src={swiperBTN} alt="" />
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="testimonials-pagination">
                        {reviews.map((_, index) => (
                            <div
                                key={index}
                                className={`pagination-bar ${activeIndex === index ? "active" : ""}`}
                            ></div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
