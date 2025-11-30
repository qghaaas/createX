import '../../main.css';
import './Courses.css';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Courses() {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3010/courses')
            .then(res => res.json())
            .then(data => setCourses(data))
            .catch(err => console.log(err));
    }, []);

    function getColor(profession) {
        switch (profession) {
            case 'Marketing':
                return '#03CEA4';
            case 'Management':
                return '#5A87FC';
            case 'HR & Recruiting':
            case 'HR & Recruting':
                return '#F89828';
            case 'Design':
                return '#F52F6E';
            case 'Development':
                return '#5AB2FF';
            default:
                return '#787A80';
        }
    }

    function getTotalPrice(pricePerMonth, durationText) {
        const months = parseInt(durationText);
        return pricePerMonth * months;
    }
    return (
        <section className="courses">
            <div className="container">
                <div className="courses-inner">

                    <div className="courses-title">
                        <div className='main-title'>
                            <h6>Ready to learn?</h6>
                            <h2>Featured Courses</h2>
                        </div>

                        <Link to="/Courses" className='link-redBorder link-redBorder_courses'>
                            View all courses
                        </Link>
                    </div>

                    <div className="courses-card_block">
                        {courses.slice(0, 6).map(course => (
                            <Link to={`/Course/${course.course_id}`}>
                                <div className="courses-card" key={course.course_id}>
                                    <img src={course.course_card_photo} alt={course.instructor_course_title} />
                                    <div className='courses-card_inner'>
                                        <span
                                            className='courses-card_cite'
                                            style={{ background: getColor(course.instructor_profession) }}>
                                            {course.instructor_profession}
                                        </span>
                                        <h3>{course.instructor_course_title}</h3>
                                        <div className="courses-card_price-by">
                                            <span>${getTotalPrice(course.price_per_month, course.duration_text)}</span>
                                            &nbsp;|&nbsp;
                                            <p>{course.instructor_name}</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
