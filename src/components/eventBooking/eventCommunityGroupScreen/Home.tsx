import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import SearchBar from '../SearchBar'
import CommunityGroupTabs from './CommunityGroupTabs'


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className=' px-0 bg-dark-gray'>
                <div className='container'>
                    <GetAppsDownload />
                </div>
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40 pt-4'>
                        <div className='container'>
                            <SearchBar />
                        </div>
                    </div>
                    <div className='banner-slider position-relative mt-4 bg-fixed'>
                        <CommunityGroupTabs />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
