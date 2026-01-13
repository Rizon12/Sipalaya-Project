import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import AdmissionProcess from './pages/AdmissionProcess.jsx'
import AboutUs from './pages/AboutUs.jsx'
import BackendAdminPanel from './pages/BackendAdminPanel.jsx'
import BlogSection from './pages/BlogSection.jsx'
import ContactUs from './pages/ContactUs.jsx'
import CoursesSection from './pages/CoursesSection.jsx'
import InstructorPortal from './pages/InstructorPortal.jsx'
import JobPlacement from './pages/JobPlacement.jsx'
import StudentPortal from './pages/StudentPortal.jsx'
import TestimonialsAndReviews from './pages/TestimonialsAndReviews.jsx'

function App() {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/courses" element={<CoursesSection/>} />
        <Route path="/about" element={<AboutUs/>}/>
        <Route path="/admission" element={<AdmissionProcess/>}/>
        <Route path="/student" element={<StudentPortal/>}/>
        <Route path="/instructor" element={<InstructorPortal/>}/>
        <Route path="/job" element={<JobPlacement/>}/>
        <Route path="/blog" element={<BlogSection/>}/>
        <Route path="/testimonialsandreviews" element={<TestimonialsAndReviews/>}/>
        <Route path="/contact" element={<ContactUs/>}/>
        <Route path="/backend" element={<BackendAdminPanel/>}/>
      </Routes>
    </div>
  )
}

export default App
