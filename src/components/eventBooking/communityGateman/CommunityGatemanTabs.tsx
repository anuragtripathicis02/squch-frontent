"use client";
import { useState } from "react";
import { Tabs, Tab } from "react-bootstrap";
import UpcomingEvents from "./UpcomingEvents";
import RecentEvents from "./RecentEvents";
import Communities from "./Communities";
import TopOrganizersSlider from "./TopOrganizersSlider";
import MyConnections from "./MyConnections";
import ExplorePeople from "./ExplorePeople";
import Gateman from "./Gateman";

const CommunityGatemanTabs = () => {
  const [key, setKey] = useState<string>("Reviews");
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
    <div className="tabs-com-sec position-relative">
      <div className="d-block blank-div"></div>
      <Tabs
        activeKey={key}
        onSelect={handleTabSelect}
        className="tabs-nav-box align-items-center container text-center flex-nowrap overflow-auto d-flex gap-0"
      >
        <Tab eventKey="Reviews" title={renderTitle("Groups")}>
          <div className="container">
            <div className="tabs-inner px-40 bg-gray">
              <div className="inner-tabs-box">
                <div className="row">
                  <div className="col-lg-4 col-md-5 mb-md-5 mb-4">
                      <Communities />
                  </div>
                  <div className="col-lg-8 col-md-7">
                    <UpcomingEvents />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>
        <Tab eventKey="Events" title={renderTitle("Events")}>
          <div className="container">
            <div className="tabs-inner bg-gray">
              <div className="inner-tabs-box">
                <div className="upcoming-events px-40">
                  <UpcomingEvents />
                  <RecentEvents />
                </div>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="People" title={renderTitle("People")}>
          <div className="container">
            <div className="tabs-inner px-40 bg-gray">
              <div className="inner-tabs-box">
                <div className="row">
                  <div className="col-md-12 mb-5">
                    <TopOrganizersSlider />
                  </div>
                </div>
                <div className="tabs-inner">
                  <div className="inner-tabs-box">
                    <div className="row">
                      <div className="col-xl-4 col-md-5 mb-md-5 mb-4">
                          <MyConnections />
                      </div>
                      <div className="col-xl-8 col-md-7 mb-md-5">
                        <ExplorePeople />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Tab>

        <Tab eventKey="Gateman" title={renderTitle("Gateman")}>
          <div className="container">
            <div className="tabs-inner px-40 bg-gray">
              <div className="inner-tabs-box pb-4">
                  <Gateman />
              </div>
            </div>
          </div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default CommunityGatemanTabs;
