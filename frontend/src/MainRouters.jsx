import { Route, Routes } from "react-router-dom"
import { HashRouter } from "react-router-dom"
import HomePageLink from "./Route/HomePageLink"
import CoursesBlokLink from "./Route/CoursesBlokLink"
import CoursePageLink from "./Route/CoursePageLink"
import EventsPageLink from "./Route/EventsPageLink"

export default function MainRouters() {
    return (
        <>
            <HashRouter>
                <Routes>

                    <Route path="/" index element={<HomePageLink />}></Route>
                    <Route path="/About-Us" element={<HomePageLink />}></Route>
                    <Route path="/Courses" element={<CoursesBlokLink />}></Route>
                    <Route path="/Course/:id" element={<CoursePageLink />} />
                    <Route path="/Events" element={<EventsPageLink />}></Route>

                </Routes >
            </HashRouter >
        </>
    )
}