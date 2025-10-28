"use client";
import { useState } from 'react';
import { Tabs, Tab } from 'react-bootstrap';
import CommunityYetRight from './CommunityYetRight';
import CommunityRules from './CommunityRules';
import CommunityAdmins from './CommunityAdmins';
import TagsCommunity from './TagsCommunity';
import InteractCommunity from './InteractCommunity';
import CommunityMembers from './CommunityMembers';
import StoryDetails from './StoryDetails';
import UpcomingEvents from './UpcomingEvents';
import RecentEvents from './RecentEvents';
import Media from './Media';
import CommunityAdminsMembers from './CommunityAdminsMembers';
import CommunityGrid from './CommunityGrid';


const CommunityDetailsTabs = () => {
  const [key, setKey] = useState<string>('About');

  const handleTabSelect = (selectedKey: string | null) => {
    if (selectedKey !== null) {
      setKey(selectedKey);
    }
  };

  const renderTitle = (label: string) => (
    <span className="tab-title d-flex align-items-center gap-2 justify-content-center">
      {label}
    </span>
  );

  return (
    <div className='tabs-com-sec position-relative bg-gray'>
      <div className='blank-div d-block'></div>
      <Tabs
        activeKey={key}
        onSelect={handleTabSelect}
        className="tabs-nav-box align-items-center container text-center flex-nowrap overflow-auto d-flex gap-0"
      >
        <Tab eventKey="About" title={renderTitle('About')}>
          
          <div className='container'>
            <div className="tabs-inner px-40">
              <div className="inner-tabs-box">
                <div className='row'>
                  <div className='col-md-5 mb-0'>
                    <CommunityYetRight />
                    <div className='d-md-block d-none'>
                      <CommunityRules />
                    </div>
                  </div>
                  <div className='col-md-7 mb-4'>
                    <CommunityAdmins />
                    <TagsCommunity />
                    <div className='d-md-none d-block mt-4'>
                      <CommunityRules />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="Discussion" title={renderTitle('Discussion')}>
          <div className='container'>
            <div className="tabs-inner px-40">
              <div className="inner-tabs-box">
                <div className='row'>
                  <div className='col-md-5'>
                    <div className='d-md-block d-none mb-4'>
                      <InteractCommunity />
                      <CommunityMembers />
                    </div>
                  </div>
                  <div className='col-md-7 mb-4'>
                    <StoryDetails />
                    <div className='d-md-none d-block'>
                      <CommunityMembers />
                      <InteractCommunity />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="Events" title={renderTitle('Events')}>
          <div className='container'>
            <div className="tabs-inner px-40">
              <div className="inner-tabs-box">
                <div className='row'>
                  <div className='col-md-12 mb-4'>
                    <UpcomingEvents />
                    <RecentEvents />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="Media" title={renderTitle('Media')}>
          
          <div className='container'>
            <div className="tabs-inner px-40">
              <div className="inner-tabs-box">
                <div className='row'>
                  <div className='col-md-12 mb-4'>
                    <Media />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="Members" title={renderTitle('Members')}>
          
          <div className='container'>
            <div className="tabs-inner px-40">
              <div className="inner-tabs-box">
                <div className='row'>
                  <div className='col-md-12 mb-4'>
                    <CommunityAdminsMembers />
                    <CommunityGrid />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  )
}

export default CommunityDetailsTabs