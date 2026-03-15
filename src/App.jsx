import Layout from "./layout/Layout"
import {Navigate, Route, Routes } from "react-router-dom";
import { lazy } from "react";

const HomePage = lazy(() => import('../src/pages/HomePage'))
const AboutPage = lazy(() => import('../src/pages/AboutPage'))
const ErrorPage = lazy(() => import('../src/pages/ErrorPage'))
const ServicesPage= lazy(() => import('../src/pages/ServicesPage'))

const App = () => {
  return (
    <Layout>
       <Routes>
            <Route path="/" element={<HomePage/>} />
            <Route path="/about" element={<AboutPage/>} />
            <Route path="/services" element={<ServicesPage/>} />
            <Route path="/404" element={<ErrorPage/>} />
            <Route path="*" element={<Navigate to={"/404"}/>}/>
       </Routes>     
    </Layout>
 
  )
}

export default App