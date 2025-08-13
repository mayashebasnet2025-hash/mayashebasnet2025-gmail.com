import React from 'react'
import TopOffer from '../TopOffer'
import Navbar from '../Navbar'
import { Outlet } from 'react-router-dom'
import Sidebar from '../sidebar'
import Banner from '../Banner'
import FlashSale from '../FlashSale'
import Footer from '../Footer'
import Card from '../Card';

const MainLayout = () => {
  return (
    <div>
      <TopOffer/>
      <Navbar/>
      <div style={{ display: 'flex', flexDirection: 'row', gap: '16px', maxWidth: '1200px', margin: '0 auto', alignItems: 'flex-start', padding: '32px 0 0 0' }}>
        <div style={{ minWidth: '220px', maxWidth: '220px', flexShrink: 0 }}>
          <Sidebar/>
        </div>
        <div style={{ flex: 1 }}>
          <Banner/>
        </div>
      </div>
      <div>
        <Outlet/> //children route ho
        <div>

          <Footer/>
        </div>

        <div>
          <FlashSale/>
        </div>
        <div> <Card/></div>
      </div>
    </div>
  )
}

export default MainLayout
