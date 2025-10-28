"use client";
import { useState } from 'react';
import { Tabs, Tab } from 'react-bootstrap';
import Communities from './Communities';
import UpcomingEvents from './UpcomingEvents';
import UpcomingEventsTabs from './UpcomingEventsTabs';
import Recommended from './Recommended ';
import TopOrganizersSlider from './TopOrganizersSlider';
import MyConnections from './MyConnections';
import ExplorePeople from './ExplorePeople';

const CommunityGroupTabs = () => {
  const [key, setKey] = useState<string>('Groups');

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
        className="tabs-nav-box container align-items-center text-center flex-nowrap overflow-auto d-flex gap-0"
      >
        <Tab eventKey="Groups" title={renderTitle('Groups')}>
          <div className='container'>
            <div className="tabs-inner px-40">
              <div className="inner-tabs-box">
                <div className='row'>
                  <div className='col-xl-4 col-md-5'>
                    <div className=' mb-5'>
                      <Communities />
                    </div>
                  </div>
                  <div className='col-xl-8 col-md-7'>
                  <UpcomingEvents />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="Events" title={renderTitle('Events')}>
          <div className='container'>
            <div className="tabs-inner px-40 ">
              <div className="inner-tabs-box">
                <div className='d-md-none d-block mb-5'>
                  <Communities />
                </div>
                <div className=''>
                  <div className='col-md-12 mb-5'>
                    <UpcomingEventsTabs />
                  </div>
                </div>
              </div>
            </div>
              
            <div className="tabs-inner px-40">
              <div className="inner-tabs-box">
                <div className='row'>
                  <div className='col-xl-4 col-md-5'>
                    <div className='d-md-block d-none mb-5'>
                      <Communities />
                    </div>
                  </div>
                  <div className='col-xl-8 col-md-7'>
                  <Recommended />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="People" title={renderTitle('People')}>
          <div className='container'>
            <div className="tabs-inner px-40 ">
              <div className="inner-tabs-box">
                <div className='d-md-none d-block mb-5'>
                  <MyConnections />
                </div>
                <div className=''>
                  <div className='col-md-12 mb-5'>
                    <TopOrganizersSlider />
                  </div>
                </div>
              </div>
            </div>
            <div className="tabs-inner px-40">
              <div className="inner-tabs-box">
                <div className='row'>
                  <div className='col-xl-4 col-md-5'>
                    <div className='d-md-block d-none mb-5'>
                      <MyConnections />
                    </div>
                  </div>
                  <div className='col-xl-8 col-md-7'>
                      <ExplorePeople />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default CommunityGroupTabs;
