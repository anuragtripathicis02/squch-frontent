"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BannerSlider from './BannerSlider';
import SocialNetwork from './SocialNetwork';
import SocialNetworkTabs from './SocialNetworkTabs';


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className=' min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='container'>
                        <div className='banner-slider-sec'>
                            <BannerSlider />
                        </div>
                    </div>
                    <div className='social-network-sec'>
                        <div className='container'>
                            <SocialNetwork />
                        </div>
                    </div>
                    <div className='events-about-sec mt-4'>
                        <SocialNetworkTabs />
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Home
