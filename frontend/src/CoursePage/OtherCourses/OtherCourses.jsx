import '../../main.css'
import './OtherCourses.css'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import swiperBTN from '../../HomePage/MeetTeam/img/swiperBTN.svg'
import { useEffect, useState } from "react"



export default function OtherCourses() {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3010/courses")
            .then(res => res.json())
            .then(data => setCourses(data))
            .catch(err => console.log("Error loading courses:", err));
    }, []);

    function getColor(profession) {
        switch (profession) {
            case 'Marketing': return '#03CEA4';
            case 'Management': return '#5A87FC';
            case 'HR & Recruiting':
            case 'HR & Recruting': return '#F89828';
            case 'Design': return '#F52F6E';
            case 'Development': return '#5AB2FF';
            default: return '#787A80';
        }
    }

    function getTotalPrice(pricePerMonth, durationText) {
        const months = parseInt(durationText);
        return pricePerMonth * months;
    }

    return (
        <section className="othercourses">
            <div className="container">
                <div className="othercourses-inner">

                    <div className="main-title main-title_othercourses">
                        <h6>Check other courses</h6>
                        <h2>You may also like</h2>
                    </div>

                    <div className="othercourses-slider">
                        <div className="meetteam-swip_slide othercourses-swip_slide">
                            <button className='swiper-prev_btn'><img src={swiperBTN} alt="" /></button>
                            <button className='swiper-next_btn'><img src={swiperBTN} alt="" /></button>
                        </div>

                        <Swiper
                            modules={[Navigation]}
                            slidesPerView={2}
                            spaceBetween={20}
                            navigation={{
                                nextEl: ".swiper-next_btn",
                                prevEl: ".swiper-prev_btn"
                            }}
                            className="courses-card_block"
                        >
                            {courses.map(course => (
                                <SwiperSlide key={course.course_id}>
                                    <Link className='link-courses_card' to={`/Course/${course.course_id}`}>
                                        <div className="courses-card">
                                            <img
                                                src={course.instructor_photo_url}
                                                alt={course.instructor_course_title}
                                            />

                                            <div className='courses-card_inner'>
                                                <span
                                                    className='courses-card_cite'
                                                    style={{ background: getColor(course.instructor_profession) }}
                                                >
                                                    {course.instructor_profession}
                                                </span>

                                                <h3>{course.instructor_course_title}</h3>

                                                <div className="courses-card_price-by">
                                                    <span>
                                                        ${getTotalPrice(course.price_per_month, course.duration_text)}
                                                    </span>
                                                    &nbsp;|&nbsp;
                                                    <p>{course.instructor_name}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>

                    <div className='othercourses-bot'>
                        <p>Do you want more courses?</p>
                        <Link to="/Courses" className="link-redBTN link-redBTN_othercourses">View all courses</Link>
                    </div>

                </div>
            </div>
        </section>
    );
}
