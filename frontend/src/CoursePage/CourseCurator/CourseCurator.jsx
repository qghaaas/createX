import '../../main.css';
import './CourseCurator.css';
import facebook from './img/facebook.svg';
import behance from './img/behance.svg';
import twitter from './img/twitter.svg';
import inIcon from './img/inIcon.svg';
import star from './img/Star.svg';
import play from './img/Play.svg';
import profile from './img/Profile.svg';
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import line from './img/line.svg'
import checkboxIcon from '../../HomePage/WhyCreatex/img/checkboxIcon.svg'



export default function CourseCurator() {
    const { id } = useParams();
    const [course, setCourse] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:3010/courses/${id}`)
            .then(res => res.json())
            .then(data => setCourse(data))
            .catch(err => console.log(err));
    }, [id]);

    const [timeLeft, setTimeLeft] = useState(() => {
        const savedEnd = localStorage.getItem("discount_end");

        if (savedEnd) {
            return Math.max(
                0,
                Math.floor((new Date(savedEnd) - new Date()) / 1000)
            );
        }

        const endDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        localStorage.setItem("discount_end", endDate);

        return 7 * 24 * 60 * 60;
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    const newEnd = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
                    localStorage.setItem("discount_end", newEnd);
                    return 7 * 24 * 60 * 60;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    function formatTime(seconds) {
        const days = Math.floor(seconds / 86400);
        const hours = Math.floor((seconds % 86400) / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        return {
            days: String(days).padStart(2, "0"),
            hours: String(hours).padStart(2, "0"),
            mins: String(mins).padStart(2, "0"),
            secs: String(secs).padStart(2, "0"),
        };
    }

    const { days, hours, mins, secs } = formatTime(timeLeft);

    const steps_process = [
        {
            number: "01",
            title: "Watching online video lectures",
            description: "Culpa nostrud commodo ea consequat aliquip reprehenderit. Veniam velit nostrud aliquip sunt."
        },
        {
            number: "02",
            title: "Passing test",
            description: "Anim reprehenderit sint voluptate exercitation adipisicing laborum adipisicing. Minim ad tempor est ea."
        },
        {
            number: "03",
            title: "Curator’s feedback",
            description: "Adipisicing esse aliqua aliquip qui amet. Aute eiusmod dolore dolore et ad et veniam ad deserunt."
        },
        {
            number: "04",
            title: "Corrections if needed",
            description: "Sit veniam aute dolore adipisicing nulla sit culpa. Minim mollit voluptate ullamco proident ea ad."
        }
    ];

    if (!course) return <p>Loading...</p>;

    return (
        <section className="coursecurator">
            <div className="container">
                <div className="coursecurator-inner">

                    <div className="coursecurator-info">

                        <div className='coursecurator-IMG'>
                            <img src={course.details_photo_url} alt={course.instructor_name} />
                        </div>

                        <div className="coursecurator-about">

                            <div className="main-title main-title_coursecurator">
                                <h6>Course curator</h6>
                                <h2>{course.instructor_name}</h2>
                                <p>{course.instructor_job_title}</p>
                            </div>

                            <ul className='coursecurator-about_item'>
                                <li>
                                    <img src={star} alt="" />
                                    <span>{course.instructor_rating}</span>
                                </li>
                                <li>
                                    <img src={play} alt="" />
                                    <span>{course.courses_count} courses</span>
                                </li>
                                <li>
                                    <img src={profile} alt="" />
                                    <span>{course.students_count} students</span>
                                </li>
                            </ul>

                            <p className='coursecurator-about_description'>
                                {course.instructor_description}
                            </p>

                            <div className='coursecurator-social_link'>
                                <img src={facebook} alt="facebook" />
                                <img src={behance} alt="behance" />
                                <img src={twitter} alt="twitter" />
                                <img src={inIcon} alt="linkedin" />
                            </div>

                        </div>
                    </div>



                    {/* Main-steps--------------------------- */}
                    <div className="main-steps">
                        <div className="main-title main-title_steps">
                            <h6>Main steps</h6>
                            <h2>Online learning process</h2>
                        </div>

                        <div className="main-steps_process">
                            {steps_process.map((step, index) => {
                                const isLast = index === steps_process.length - 1;

                                return (
                                    <div
                                        className={`main-steps_process-item ${isLast ? "last-step" : ""}`}
                                        key={index}
                                    >
                                        <div className="process-item_number">
                                            <span>{step.number}</span>

                                            {!isLast && <img src={line} alt="" />}
                                        </div>

                                        <h3>{step.title}</h3>
                                        <p>{step.description}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>


                    {/* discount--------------------------------- */}
                    <div className="discount">
                        <div className='discount-top'>
                            <h2>20% discount for early birds!</h2>

                            <div className="discount-timer">
                                <div className="timer-item">
                                    <h5>{days}</h5>
                                    <p>Days</p>
                                </div>
                                <div className="timer-item">
                                    <h5>{hours}</h5>
                                    <p>Hours</p>
                                </div>
                                <div className="timer-item">
                                    <h5>{mins}</h5>
                                    <p>Mins</p>
                                </div>
                                <div className="timer-item">
                                    <h5>{secs}</h5>
                                    <p>Sec</p>
                                </div>
                            </div>
                        </div>

                        <form className="discount-form">
                            <div className="discount-input_group">
                                <label>Full name</label>
                                <input type="text" placeholder="Your full name" />
                            </div>

                            <div className="discount-input_group">
                                <label>Email</label>
                                <input type="email" placeholder="Your working email" />
                            </div>

                            <div className="discount-input_group">
                                <label>Phone</label>
                                <input type="text" placeholder="Your phone number" />
                            </div>

                            <button className="link-redBTN link-redBTN_discount">Join the course</button>
                        </form>
                    </div>



                    {/* benefit-course------------------------------------------- */}
                    <div className="benefit-course">
                        <div className="main-title main-title_course">
                            <h6>For whom?</h6>
                            <h2>Who will benefit from the course:</h2>
                        </div>

                        <ul className='benefit-course_item'>
                            <li>
                                <img src={checkboxIcon} alt="" />
                                <p>Specialists with more than 1 year of active work experience</p>
                            </li>
                            <li>
                                <img src={checkboxIcon} alt="" />
                                <p>Mobile app designers who want to improve their skills in solving business problems, creating and testing human-centered interfaces</p>
                            </li>
                            <li>
                                <img src={checkboxIcon} alt="" />
                                <p>Professional designers who want to feel more confident in UX</p>
                            </li>
                            <li>
                                <img src={checkboxIcon} alt="" />
                                <p>Specialists who would like to structure their knowledge, fill in the gaps</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
