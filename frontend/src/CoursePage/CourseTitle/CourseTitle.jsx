import '../../main.css'
import './CourseTitle.css'
import NavMenu from '../../HomePage/NavMenu/NavMenu'
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function CourseTitle() {
    const { id } = useParams();
    const [course, setCourse] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:3010/courses/${id}`)
            .then(res => res.json())
            .then(data => setCourse(data))
            .catch(err => console.log(err));
    }, [id]);

    if (!course) return <p>Loading...</p>;

    return (
        <section className="coursetitle">

            <NavMenu />

            <div className="container">
                <div className="coursetitle-inner">

                    <div className="bot-title_course">
                        <h6>Course</h6>
                        <h2>{course.instructor_course_title}</h2>
                    </div>

                </div>
            </div>
        </section>
    );
}
