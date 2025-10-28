import React from 'react'
import CommunityYetRight from './CommunityYetRight'
import CommunityAdmins from './CommunityAdmins'
import ExploreNeaighouring from './ExploreNeaighouring'
import EventLocation from './EventLocation'
import EventHosts from './EventHosts'
import TagsCommunity from './TagsCommunity'
import Community from './Community'
import Vendors from './Vendors'
import Gateman from './Gateman'
import Enhancements from './Enhancements'
import SetPriceVariation from './SetPriceVariation'
import FloorPlan from './FloorPlan'
import Link from 'next/link'

const EventPreview = () => {
  return (
    <div className='about-network-sec pt-md-4'>
        <div className='row'>
            <div className='col-lg-5 col-md-6 mb-4 order-md-1 order-2'>
                <div className='right-network-box'>
                    <div className='d-md-block d-none'>
                        <EventLocation />
                    </div>
                    
                    <div className='d-md-block d-none'>
                    <EventHosts />
                    </div>
                    <div className='d-md-block d-none'>
                    <TagsCommunity />
                    </div>
                    <Community />

                    <div className='d-md-block d-none'>
                        <Vendors />
                    </div>
                    <div className='d-md-block d-none'>
                        <Gateman />
                    </div>
                    
                </div>
            </div>
            <div className='col-lg-7 col-md-6 mb-4 order-md-2 order-1'>
                <div className='lrft-network-box'>
                    <CommunityYetRight />
                    <CommunityAdmins />
                    <FloorPlan />
                    <div className='d-md-none d-block'>
                        <EventHosts />
                    </div>
                    <div className='d-md-none d-block'>
                        <SetPriceVariation />
                    </div>
                    <div className='d-md-none d-block'>
                        <TagsCommunity />
                    </div>
                    <div className='d-md-none d-block'>
                        <Enhancements />
                    </div>
                    <div className='d-md-none d-block mt-4'>
                        <EventLocation />
                    </div>
                    <div className='d-md-none d-block'>
                        <Vendors />
                    </div>

                    <div className='d-md-none d-block'>
                        <Gateman />
                    </div>

                    <ExploreNeaighouring />
                    <div className='d-md-block d-none'>
                        <SetPriceVariation />
                    </div>
                    <div className='d-md-block d-none'>
                        <Enhancements />
                    </div>
                </div>
            </div>
            
            <div className='col-md-12 mb-5 order-3 mobile-button-fix'>
                <hr className='light-grey-border'/>
                <ul className='d-flex align-items-center justify-content-end list-unstyled p-0 m-0 gap-2 pt-3'>
                    <li>
                        <Link href="" className='btn btn btn-primary btn-light bg-white btn-text-dark'>Save as Draft</Link>
                    </li>
                    <li>
                        <Link href="" className='btn btn-primary'>Publish Event</Link>
                    </li>
                </ul>
            </div>

        </div>
    </div>
  )
}

export default EventPreview