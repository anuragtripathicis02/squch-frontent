import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BookingsLiveEventListTab from './BookingsLiveEventListTab'


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className=' bg-gray px-0 min-vh-100'>
                <div className='container'>
                    <GetAppsDownload />
                </div>
                <div className='wrapper-box'>
                    <div className=' p-0'>
                        <BookingsLiveEventListTab />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
