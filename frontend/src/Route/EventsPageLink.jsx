import AllEvents from "../EventsPage/AllEvents/AllEvents"
import NavMenu from "../HomePage/NavMenu/NavMenu"
import Subscribe from '../HomePage/Subscribe/Subscribe'
import Footer from '../HomePage/Footer/Footer'



export default function EventsPageLink() {
    return (
        <>
            <NavMenu />
            <AllEvents />
            <Subscribe/>
            <Footer/>
        </>
    )
}