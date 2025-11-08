import React from 'react'
import { Outlet } from 'react-router'
import Footer from '../page/Footer'
import Header from '../page/Header'

const Rootlayout = () => {
  return (
    <>
    <Header />
  <Outlet/>
  {/* <Footer /> */}
    </>
  )
}

export default Rootlayout