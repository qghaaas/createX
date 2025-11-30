import '../../main.css';
import './AboutCourse.css';
import checkboxIcon from '../../HomePage/WhyCreatex/img/checkboxIcon.svg';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function AboutCourse() {
    const { id } = useParams();
    const [course, setCourse] = useState(null);
    const [learnList, setLearnList] = useState([]);

    useEffect(() => {
        fetch(`http://localhost:3010/courses/${id}`)
            .then(res => res.json())
            .then(data => {
                setCourse(data);
                setLearnList(data.what_you_will_learn || []);
            })
            .catch(err => console.log(err));
    }, [id]);

    if (!course) return <p>Loading...</p>;

    function formatDate(str) {
        const date = new Date(str);
        return date.toLocaleString("en-US", { month: "short", day: "numeric" });
    }

    const start = formatDate(course.start_date);
    const end = formatDate(course.end_date);

    return (
        <div className="aboutcourse">
            <div className="container">
                <div className="aboutcourse-inner">

                    <div className="сourse-overview">
                        <div>
                            <h2>About the course</h2>
                            <p>{course.course_description}</p>
                        </div>

                        <ul className='сourse-overview_item'>
                            <h3>You will learn:</h3>
                            {learnList.map((item, index) => (
                                <li key={index}>
                                    <img src={checkboxIcon} alt="" />
                                    <p>{item.item_text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="course-summary">
                        <div className="course-summary_item">
                            <h4>Dates</h4>
                            <span>{start} – {end}</span>
                            <p>Metus turpis sit lorem lacus, in elit tellus lacus.</p>
                        </div>

                        <div className="course-summary_item">
                            <h4>Duration</h4>
                            <span>{course.duration_text} – {course.lessons_count} lessons</span>
                            <p>Rhoncus pellentesque auctor auctor orci vulputate faucibus quis ut.</p>
                        </div>

                        <div className="course-summary_item">
                            <h4>Price</h4>
                            <span>${course.price_per_month} per month</span>
                            <p>Nulla sem adipiscing adipiscing felis fringilla. Adipiscing mauris quam ac elit tristique dis.</p>
                        </div>

                        <button className='link-redBTN link-redBTN_course'>Join the course</button>
                    </div>

                </div>
            </div>
        </div>
    );
}
