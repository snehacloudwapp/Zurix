import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../layoutParts/header/Header'
import Footer from '../layoutParts/footer/Footer'

const AppLayout = () => {
    return (
        <>
            <Header />
            <Outlet />
            <Footer />
        </>

    )
}

export default AppLayout