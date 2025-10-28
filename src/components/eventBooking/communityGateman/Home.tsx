"use client";
import Image from "next/image";
import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Link from 'next/link'
import EventsVideoImg from "../../../../public/images/events-video-img.png"
import SearchBar from "./SearchBar";
import CommunityGatemanTabs from "./CommunityGatemanTabs";
// import GoingLiveRight from "./GoingLiveRight";


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className=' bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 pt-4'>
                        <div className='position-relative'>
                            <div className="container">
                                <div className=" px-40">
                                    <SearchBar />
                                </div>
                            </div>
                            <div className=' mt-4 bg-fixed'>
                                <div className='col-md-12 mb-4'>
                                   <CommunityGatemanTabs />
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
