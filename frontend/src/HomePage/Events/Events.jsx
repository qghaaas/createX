import '../../main.css'
import './Events.css'
import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Events({ limit }) {

    const [lectures, setLectures] = useState([]);

    useEffect(() => {
        fetch("http://localhost:3010/api/lectures")
            .then(res => res.json())
            .then(data => setLectures(data))
            .catch(err => console.log(err));
    }, []);

    const visibleLectures = limit ? lectures.slice(0, limit) : lectures;

    return (
        <section className="events allevents">
            <div className="container">
                <div className="events-inner">

                    <div className="main-title main-title-events">
                        <h6>Our Events</h6>
                        <h2>Lectures & workshops</h2>
                    </div>

                    <div className="lect-work">

                        {visibleLectures.map(item => (
                            <div className="lect-work-card  lect-work-card-events" key={item.id}>
                                <p className='lect-work-day'>{item.event_day}</p>

                                <div className="lect-work_datetime">
                                    <p>{item.month_name}</p>
                                    <span>
                                        {item.event_time_start.slice(0, 5)} - {item.event_time_end.slice(0, 5)}
                                    </span>
                                </div>

                                <div className="lect-work-info">
                                    <h3>{item.title}</h3>
                                    <p>{item.lecture_type}</p>
                                </div>

                                <Link className='link-redBorder link-redBorder_events' to={`/events/${item.id}`}>
                                    View more
                                </Link>
                            </div>
                        ))}

                    </div>

                </div>
            </div>
        </section>
    )
}

