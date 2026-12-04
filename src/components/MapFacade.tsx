"use client";

import Image from "next/image";
import { useState } from "react";

const Q = "1800+West+End+Ave+Suite+300+Nashville+TN+37203";

/* The Google map only loads when asked: faster page, and no third-party cookies until the visitor chooses. */
export default function MapFacade() {
  const [on, setOn] = useState(false);
  return (
    <div className="map">
      {on ? (
        <iframe
          title="Map: Avenue Dermatology, 1800 West End Ave, Suite 300, Nashville"
          src={`https://www.google.com/maps?q=${Q}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <>
          <Image src="/images/clinic-lounge.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 55vw" quality={70} className="map-bg" />
          <div className="map-card">
            <span className="map-pin" aria-hidden="true" />
            <p className="map-addr">
              1800 West End Ave, Suite 300
              <br />
              Nashville, TN 37203
            </p>
            <p className="map-near">Midtown · near Vanderbilt &amp; The Gulch</p>
            <div className="map-actions">
              <button className="btn btn--dark btn--sm" onClick={() => setOn(true)}>
                <span>Show map</span>
              </button>
              <a className="ulink" href={`https://www.google.com/maps/search/?api=1&query=${Q}`} target="_blank" rel="noopener">
                Open in Google Maps ↗
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
