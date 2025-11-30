import '../../main.css'
import './AllEvents.css'
import { useState } from "react";
import arrowDown from './img/arrowDown.svg'
import listIcon from './img/listIcon.svg'
import gridIcon from './img/gridIcon.svg'
import arrowNextPrev from './img/arrowNextPrev.svg'
import searchIcon from '../../CoursesPage/img/search.svg'
import Events from '../../HomePage/Events/Events';


export default function AllEvents() {
    const [category, setCategory] = useState("all themes");
    const [sort, setSort] = useState("newest");
    const [count, setCount] = useState(9);
    const [search, setSearch] = useState("");

    const categories = ["all themes", "marketing", "design", "business", "psychology"];
    const sortOptions = ["newest", "oldest", "popular"];
    return (
        <>
            <section className="allevents">
                <div className="container container_allevents">
                    <div className="AllEvents-inner">
                        <div className="main-title main-title_allevents">
                            <h6>Our events</h6>
                            <h2>Lectures, workshops & master-classes</h2>
                        </div>

                        <div className="events-filters">
                            <div className="filter-block">
                                <label>Event category</label>

                                <div className="dropdown">
                                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                                        {categories.map((item, i) => (
                                            <option key={i} value={item}>{item}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="filter-block">
                                <label>Sort by</label>

                                <div className="dropdown">
                                    <select value={sort} onChange={(e) => setSort(e.target.value)}>
                                        {sortOptions.map((item, i) => (
                                            <option key={i} value={item}>{item}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="filter-block">
                                <label>Show</label>

                                <input
                                    type="number"
                                    min="1"
                                    max="50"
                                    value={count}
                                    onChange={(e) => setCount(e.target.value)}
                                    className="count-input"
                                />

                                <span className="events-per-page">events per page</span>
                            </div>

                            <form className='sort-course_form filter-search_allevents'>
                                <input
                                    type="text"
                                    placeholder="Search event..." />
                                <button type="submit">
                                    <img src={searchIcon} alt="" />
                                </button>
                            </form>

                            <div className="view-switch">
                                <button className="list-view"><img src={listIcon} alt="" /></button>
                                <button className="grid-view"><img src={gridIcon} alt="" /></button>
                            </div>

                        </div>
                    </div>
                </div>
                <Events />
            </section>
        </>
    )
}