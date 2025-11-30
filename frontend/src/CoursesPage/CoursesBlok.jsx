import '../main.css';
import './CoursesBlok.css';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import convert from './img/convert.svg';
import search from './img/search.svg';

export default function CoursesBlok() {
    const [courses, setCourses] = useState([]);
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [tempSearch, setTempSearch] = useState("");
    const [rotating, setRotating] = useState(false);

    useEffect(() => {
        fetch('http://localhost:3010/courses')
            .then(res => res.json())
            .then(data => setCourses(data))
            .catch(err => console.log(err));
    }, []);

    function getColor(profession) {
        switch (profession) {
            case 'Marketing': return '#03CEA4';
            case 'Management': return '#5A87FC';
            case 'HR & Recruiting':
            case 'HR & Recruting': return '#F89828';
            case 'Design': return '#F52F6E';
            case 'Development': return '#7772F1';
            default: return '#787A80';
        }
    }

    const categoryCounts = {
        All: courses.length,
        Marketing: courses.filter(c => c.instructor_profession === "Marketing").length,
        Management: courses.filter(c => c.instructor_profession === "Management").length,
        "HR & Recruiting": courses.filter(c => c.instructor_profession === "HR & Recruiting" || c.instructor_profession === "HR & Recruting").length,
        Design: courses.filter(c => c.instructor_profession === "Design").length,
        Development: courses.filter(c => c.instructor_profession === "Development").length
    };


    const filteredCourses = courses.filter(course => {
        const byCategory =
            activeCategory === "All" ||
            course.instructor_profession === activeCategory ||
            (activeCategory === "HR & Recruiting" && (course.instructor_profession === "HR & Recruiting" || course.instructor_profession === "HR & Recruting"));

        const bySearch =
            course.instructor_course_title
                .toLowerCase()
                .includes(searchQuery.toLowerCase());

        return byCategory && bySearch;
    });

    function handleRotate() {
        setRotating(true);
        setTimeout(() => setRotating(false), 600);
    }

    function getTotalPrice(pricePerMonth, durationText) {
        const months = parseInt(durationText);
        return pricePerMonth * months;
    }
    return (
        <section className="coursesblok">
            <div className="container">
                <div className="coursesblok-inner">

                    <div className='main-title main-title_coursesblok'>
                        <h6>Ready to learn?</h6>
                        <h2>Featured Courses</h2>
                    </div>

                    <div className="sort-course">

                        <ul className='sort-course_inner'>
                            {Object.keys(categoryCounts).map(cat => (
                                <li key={cat}>
                                    <button
                                        onClick={() => setActiveCategory(cat)}
                                        className={activeCategory === cat ? "active-category" : ""}
                                    >
                                        {cat}
                                        <span>{categoryCounts[cat]}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>

                        <form
                            className='sort-course_form'
                            onSubmit={(e) => {
                                e.preventDefault();
                                setSearchQuery(tempSearch);
                            }}>

                            <input
                                type="text"
                                placeholder="Search course..."
                                value={tempSearch}
                                onChange={(e) => setTempSearch(e.target.value)}
                            />
                            <button type="submit">
                                <img src={search} alt="" />
                            </button>
                        </form>
                    </div>

                    <div className="courses-card_block coursesblok-blok">
                        {filteredCourses.map(course => (
                            <Link className='link-courses_card' to={`/Course/${course.course_id}`} key={course.course_id}>
                                <div className="courses-card coursesblok-card">

                                    <img src={course.instructor_photo_url} alt={course.instructor_course_title} />

                                    <div className='courses-card_inner courses-card_inner-coursesblok'>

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

                    <button
                        className={`load-more ${rotating ? "rotate" : ""}`}
                        onClick={handleRotate}
                    >
                        <img src={convert} alt="" />
                        Load more
                    </button>

                </div>
            </div>
        </section>
    );
}
