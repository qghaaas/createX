import '../../main.css'
import './Benefits.css'
import star from './img/star.svg'
import shape from './img/shape.svg'
import library from './img/library.svg'
import community from './img/community.svg'
import benefitsContent from './img/benefitsContent.png'
import { useState } from 'react'

export default function Benefits() {
    const [activeItem, setActiveItem] = useState(0) 

    const benefitsItems = [
        { 
            icon: star, 
            text: 'Experienced Tutors',
            title: 'Only practicing tutors',
            description: 'Urna nisi, arcu cras nunc. Aenean quam est lobortis mi non fames dictum suspendisse. Morbi mauris cras massa ut dolor quis sociis mollis augue. Nunc, sodales tortor sit diam mi amet massa. Fermentum diam diam sociis vestibulum. Nulla nisl accumsan, id dignissim massa ut amet. Amet enim, nisi tempus vehicula.'
        },
        { 
            icon: shape, 
            text: 'Feedback & Support',
            title: 'Feedback & Support',
            description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam auctor, nisl eget ultricies tincidunt, nisl nisl aliquam nisl, eget ultricies nisl nisl eget nisl. Nullam auctor, nisl eget ultricies tincidunt.'
        },
        { 
            icon: library, 
            text: '24/7 Online Library',
            title: '24/7 Online Library',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit vel obcaecati culpa, provident consectetur iste maxime in molestiae doloremque placeat!'
        
        },
        { 
            icon: community, 
            text: 'Community',
            title: 'Community',
            description: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit vel obcaecati culpa, provident consectetur iste maxime in molestiae doloremque placeat! Aenean quam est lobortis mi non fames dictum suspendisse.'
        }
    ]

    return (
        <>
            <section className="benefits">
                <div className="container">
                    <div className="benefits-inner">
                        <div className="main-title main-title-benefits">
                            <h6>Our benefits</h6>
                            <h2>That's how we do it</h2>
                        </div>
                        
                        <ul className='benefits-active_list'>
                            {benefitsItems.map((item, index) => (
                                <li 
                                    key={index}
                                    className={activeItem === index ? 'active' : ''}
                                    onClick={() => setActiveItem(index)}
                                >
                                    <img src={item.icon} alt={item.text} />
                                    <p>{item.text}</p>
                                </li>
                            ))}
                        </ul>

                        <div className="benefits-content_list">
                            <div className="benefits-text-content">
                                <h3 key={activeItem} className="slide-in-right">
                                    {benefitsItems[activeItem].title}
                                </h3>
                                <p key={activeItem + "desc"} className="slide-in-right">
                                    {benefitsItems[activeItem].description}
                                </p>
                            </div>
                            <img src={benefitsContent} alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}