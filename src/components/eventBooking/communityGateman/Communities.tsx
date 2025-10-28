"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import EventsCommunities01 from "../../../../public/images/events-Communities-01.png";
import EventsCommunities02 from "../../../../public/images/events-Communities-02.png";
import EventsCommunities03 from "../../../../public/images/events-Communities-03.png";

const Communities = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <div className='communities-sec'>
      <div className="heading-head d-md-block d-flex align-items-center justify-content-between gap-2 w-100">
        <h2 className="mb-0">My Communities (13)</h2>
        <Link className="link-text d-md-none d-block" href="">See All</Link>
      </div>
        <hr className="hr-line mt-3 mb-4" />
      <div className='communities-list'>

        {/* Always show first 3 */}
        <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
          <div className='left-box d-flex align-items-center gap-2'>
            <div className='img-box'>
              <Image src={EventsCommunities01} alt="" />
            </div>
            <div className='text-box'>
              <h6>New York Fashion Week</h6>
              <p><strong>Mavik, John, Mia</strong> & 5 more are also members</p>
            </div>
          </div>
          <div className='right-box'>
            <span>12</span>
          </div>
        </div>

        <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
          <div className='left-box d-flex align-items-center gap-2'>
            <div className='img-box'>
              <Image src={EventsCommunities02} alt="" />
            </div>
            <div className='text-box'>
              <h6>Local Food Fest</h6>
              <p><strong>Mavik, John, Mia</strong> & 5 more are also members</p>
            </div>
          </div>
          <div className='right-box'>
            <span>2</span>
          </div>
        </div>

        <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
          <div className='left-box d-flex align-items-center gap-2'>
            <div className='img-box'>
              <Image src={EventsCommunities03} alt="" />
            </div>
            <div className='text-box'>
              <h6>Better Health</h6>
              <p><strong>Mavik, John, Mia </strong>& 5 more are also members</p>
            </div>
          </div>
          <div className='right-box'>
            <span>15</span>
          </div>
        </div>

        {/* Show only when showAll is true */}
        {showAll && (
          <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
            <div className='left-box d-flex align-items-center gap-2'>
              <div className='img-box'>
                <Image src={EventsCommunities01} alt="" />
              </div>
              <div className='text-box'>
                <h6>New York Fashion Week</h6>
                <p><strong>Mavik, John, Mia</strong> & 5 more are also members</p>
              </div>
            </div>
            <div className='right-box'>
              <span>12</span>
            </div>
          </div>
        )}

        <div className="btn-explore pt-2 d-md-block d-none">
          <button className="btn-text border-0 bg-transparent" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show Less" : "Explore More"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Communities;
