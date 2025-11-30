import { useState } from 'react'
import '../../main.css'
import './CourseProgram.css'
import minus from './img/minus.svg'
import plus from './img/plus.svg'
import courserogramIMG from './img/courserogramIMG.png'



export default function CourseProgram() {

    const lessons = [
        {
            title: "Aliquet lectus urna viverra in odio.",
            text: "Nulla amet, sagittis potenti rhoncus sit. Elit lectus nec pulvinar aliquet donec enim, ornare. Lacus facilisi curabitur turpis varius mauris. Nisi, tempus risus, odio mi suscipit sed. Curabitur faucibus porttitor quis sem lacus, arcu feugiat facilisis. Commodo nunc orci vitae accumsan id."
        },
        {
            title: "Orci commodo, viverra orci mollis ut euismod.",
            text: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam atque nisi consequatur eius fuga accusantium facere excepturi quo repellendus molestiae!"
        },
        {
            title: "Sagittis vitae facilisi rutrum amet mauris quisque vel.",
            text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil ab reiciendis, quam ex placeat cum expedita totam, non sint deserunt dicta sed perspiciatis, neque vitae! Quo ipsa aperiam consectetur repellendus."
        },
        {
            title: "In id dolor quis nunc, urna hendrerit pharetra.",
            text: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Laudantium, dolores!"
        },
        {
            title: "Est, ut tempus id rutrum facilisi.",
            text: "    Lorem ipsum dolor sit amet consectetur adipisicing elit. Omnis asperiores accusantium optio dolore sint fugiat!"
        },
        {
            title: "Amet nec in pellentesque.",
            text: "    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid eius rem vel velit, ratione aut distinctio a dicta tempora quisquam. Quod assumenda praesentium porro rerum saepe magni molestias sit dignissimos!"
        },
        {
            title: "Massa vel arcu mauris, id vel rhoncus mattis quis.",
            text: " Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi architecto aperiam nulla maiores animi rem dolorum tempore quas debitis optio ipsam nisi, accusantium a, aut fugiat, maxime reiciendis distinctio modi explicabo? Repellendus, iste!"
        },
        {
            title: "Neque, cursus sapien nullam id.",
            text: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sequi, facere. Ipsam aliquid quidem ea, laudantium, provident eius, in iure doloremque porro cumque error voluptates sunt dolorem consequuntur sed iusto animi."
        },
    ];

    const [openIndex, setOpenIndex] = useState(null)

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index)
    }

    return (
        <section className="courserogram">
            <div className="container">
                <div className="courserogram-inner">
                    <div className="courserogram-content">

                        <div className="main-title main-title_courserogram">
                            <h6>Course program</h6>
                            <h2>What will you learnА</h2>
                        </div>

                        <ul className="courserogram-lesson">
                            {lessons.map((lesson, index) => (
                                <li key={index} className={openIndex === index ? "open" : ""}>
                                    <div className='courserogram-lesson_drop'>
                                        <button onClick={() => toggle(index)}>
                                            <img src={openIndex === index ? minus : plus} alt="toggle" />
                                        </button>
                                        <span><span>Lesson</span>{index + 1}.</span>
                                        <h3>{lesson.title}</h3>
                                    </div>

                                    {openIndex === index && (
                                        <p>{lesson.text}</p>
                                    )}
                                </li>
                            ))}
                        </ul>

                    </div>

                    <img src={courserogramIMG} alt="" />
                </div>
            </div>
        </section>
    )
}
