import React from 'react'
import Banner from '../../Components/Banner/Banner'
import Stats from '../../Components/stats/Stats'
import ComplaintCategories from '../../Components/ComplaintCategories/ComplaintCategories'
import DownloadSection from '../../Components/DownloadSection/DownloadSection'
import FlowChart from '../../Components/FlowChart/FlowChart'

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <Stats></Stats>
      <ComplaintCategories></ComplaintCategories>
      <DownloadSection></DownloadSection>
      <FlowChart></FlowChart>
    </div>
  )
}

export default Home