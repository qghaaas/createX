import CourseTitle from "../CoursePage/CourseTitle/CourseTitle";
import AboutCourse from '../CoursePage/AboutCourse/AboutCourse'
import CourseCurator from "../CoursePage/CourseCurator/CourseCurator";
import CourseProgram from "../CoursePage/CourseProgram/CourseProgram";
import RegisterCourse from "../CoursePage/RegisterCourse/RegisterCourse";
import OtherCourses from "../CoursePage/OtherCourses/OtherCourses";


export default function CoursePageLink() {
    return (
        <>
            <CourseTitle />
            <AboutCourse />
            <CourseCurator />
            <CourseProgram />
            <RegisterCourse />
            <OtherCourses />
        </>
    )
}