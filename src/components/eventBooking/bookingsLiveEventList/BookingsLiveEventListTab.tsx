"use client";
import { useState } from 'react';
import { Tabs, Tab } from 'react-bootstrap';
import LiveEvent from './LiveEvent';
import UpcomingEvents from './UpcomingEvents';
import EventsHistory from './EventsHistory';

const BookingsLiveEventListTab = () => {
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
    <div className='tabs-com-sec position-relative bg-fixed'>
      <div className='blank-div'></div>
      <Tabs
        activeKey={key}
        onSelect={handleTabSelect}
        className="tabs-nav-box container  align-items-center text-center flex-nowrap overflow-auto d-flex gap-0"
      >
        <Tab eventKey="Groups" title={renderTitle('Live Event')}>
          <div className='container'>
            <div className="tabs-inner px-40">
              <div className="inner-tabs-box">
                  <LiveEvent />
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="Events" title={renderTitle('Upcoming Events')}>
          <div className='container'>
            <div className=" tabs-inner px-40">
              <div className="inner-tabs-box">
                <div className='row'>
                  <div className='col-md-12 '>
                    <UpcomingEvents /> 
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="People" title={renderTitle('Completed')}>
          <div className='container'>
            <div className=" tabs-inner px-40">
              <div className="inner-tabs-box">
                <div className='row'>
                  <div className='col-md-12 '>
                    <EventsHistory />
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

export default BookingsLiveEventListTab