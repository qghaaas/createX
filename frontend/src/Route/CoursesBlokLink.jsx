import { useState, useEffect } from 'react'
import NavMenu from '../HomePage/NavMenu/NavMenu'
import CoursesBlok from "../CoursesPage/CoursesBlok"
import { RenderTestimonials } from '../HomePage/MeetTeam/MeetTeam'
import Certificate from '../HomePage/Certificate/Certificate'
import Subscribe from '../HomePage/Subscribe/Subscribe'
import Footer from '../HomePage/Footer/Footer'



export default function CoursesBlokLink() {
    const [reviews, setReviews] = useState([])
    const [activeIndex, setActiveIndex] = useState(0)

    useEffect(() => {
        async function getReviews() {
            try {
                const res = await fetch("http://localhost:3010/api/reviews")
                const data = await res.json()
                setReviews(data)
            } catch (err) {
                console.log("Error loading reviews:", err)
            }
        }
        getReviews()
    }, [])

    return (
        <>
            <NavMenu />
            <CoursesBlok />
            <RenderTestimonials
                reviews={reviews}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
                withBackground={true}
            />
            <Certificate />
            <Subscribe />
            <Footer />
        </>
    )
}
