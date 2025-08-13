import React from 'react'
import Sidebar from '../components/sidebar'
import Banner from '../components/Banner'
import FlashSale from '../components/FlashSale'
import SwiperComp from '../components/SwiperComp'

const Home = () => {
  return (
    <div style={{ display: 'flex', gap: '24px', maxWidth: '1300px', margin: '0 auto', padding: '32px 0' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <Banner />
        <FlashSale />
        <SwiperComp products={[]} leftArrow={''} rightArrow={''} />
      </div>
    </div>
  )
}

export default Home
