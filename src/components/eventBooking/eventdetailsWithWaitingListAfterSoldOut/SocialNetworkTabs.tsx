"use client";
import { useState } from 'react';
import { Tabs, Tab } from 'react-bootstrap';
import About from './About';
import Discussion from './Discussion';
import Media from './Media';
import People from './People';


const SocialNetworkTabs = () => {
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
    <div className='tabs-com-sec position-relative'>
      <div className='blank-div d-block'></div>
      <Tabs
        activeKey={key}
        onSelect={handleTabSelect}
        className="tabs-nav-box container align-items-center text-center flex-nowrap overflow-auto d-flex gap-0"
      >
        <Tab eventKey="About" title={renderTitle('About')}>
          <div className='container'>
            <div className="tabs-inner px-40 bg-gray">
              <div className="inner-tabs-box">
                  <About />
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="Discussion" title={renderTitle('Discussion')}>
          <div className='container'>
            <div className="tabs-inner px-40 bg-gray">
              <div className="inner-tabs-box">
                    <Discussion />
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="Media" title={renderTitle('Media')}>
          <div className='container'>
            <div className="tabs-inner px-40 bg-gray">
              <div className="inner-tabs-box pb-4">
                <Media />
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="People" title={renderTitle('People')}>
          <div className='container'>
            <div className="tabs-inner px-40 bg-gray">
              <div className="inner-tabs-box">
                <People />
            </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  )
}

export default SocialNetworkTabs