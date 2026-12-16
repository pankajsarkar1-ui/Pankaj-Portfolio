import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { PointerEvent as ReactPointerEvent, ReactNode, WheelEvent as ReactWheelEvent } from "react";

// served under the portfolio at /prototypes/order-tracking/, so assets follow the base path
const A = `${import.meta.env.BASE_URL}assets`;
const img = (id: string) => `${A}/${id}`;

/* ---------------------------------------------------------------- data */

type MarkerKind = "default" | "completed" | "pickup" | "pickupDelay" | "drop" | "truck" | "warehouse" | "rider";

type Marker = {
  id: string;
  kind: MarkerKind;
  /** Anchor (bottom-centre of the marker) in 360 x 309 design coordinates. */
  x: number;
  y: number;
  prefix?: string;
  title: string;
  /** Untruncated name revealed for 3s when the tooltip chevron is tapped. */
  full?: string;
  sub?: string;
  open?: boolean;
  /** Delay callout: amber tooltip with this leading icon asset. */
  alert?: string;
  /** Amber exclamation badge on the glyph (delayed truck). */
  badge?: boolean;
};

type MapConfig = {
  view: "macro" | "micro";
  routeLines?: { src: string; x: number };
  pickupRoute?: boolean;
  markers: Marker[];
};

type StepStatus = "complete" | "current" | "upcoming";

type Step = {
  title: string;
  status: StepStatus;
  meta?: string;
  metaPlain?: boolean;
  titleTone?: "green" | "default" | "amber";
  check?: boolean;
  body?: ReactNode;
  progress?: number;
  /** Progress fill turns amber past the delay point. */
  delayed?: boolean;
};

type DelayInfo = { tone: "rain" | "ops"; title: string; message: string };

type JourneyState = {
  id: string;
  label: string;
  /** Marker the expanded map zooms onto. */
  focus: string;
  beforePickup?: boolean;
  /** "Delivery by" value in Order Details. */
  deliveryBy: string;
  map: MapConfig;
  card: "pickupDate" | "pickingUp" | "deliveryDate" | "arriving" | "delivered" | "delayPickup" | "delayDelivery";
  steps: Step[];
  delivered?: boolean;
  /** Delay alert banner shown above the map. */
  delay?: DelayInfo;
  /** Journey group heading in the prototype switcher. */
  group: "Happy flow" | "Delays" | "Edge cases";
  /** Weight mismatch: the parcel is held until the difference is paid. */
  hold?: { actual: string; declared: string; excess: string; amount: string };
};

const macroBase = (lineSrc: string, containerLeft: number) => ({ src: lineSrc, x: containerLeft + 36 });

const drop = (x: number, y: number, title = "Wardha", prefix: string | null = "Drop:"): Marker => ({
  id: "drop",
  kind: "drop",
  x,
  y,
  prefix: prefix ?? undefined,
  title,
  sub: "28 Oct",
  open: true,
});

/** In-transit delay (rain / operations / congestion): same route as "In transit" with an amber callout on the truck. */
function delayedTransit(o: { id: string; label: string; delay: DelayInfo; callout: string; calloutIcon: string; progress: number }): JourneyState {
  return {
    id: o.id,
    group: "Delays",
    label: o.label,
    deliveryBy: "30 Oct - 1 Nov",
    focus: "truck",
    card: "delayDelivery",
    delay: o.delay,
    map: {
      view: "macro",
      routeLines: macroBase("e48f944fdb862811.svg", 25),
      markers: [
        { id: "pickup", kind: "pickup", x: 60, y: 156, prefix: "Pickup:", title: "Govind Nagar", sub: "24 Oct, 4PM" },
        { id: "n1", kind: "completed", x: 109, y: 180, title: "Aurangabad Hub", sub: "25 Oct, 9AM" },
        { id: "n2", kind: "completed", x: 152, y: 201, title: "Nanded Hub", sub: "26 Oct, 11AM" },
        { id: "n3", kind: "default", x: 207, y: 147, title: "Adilabad", sub: "Expected 25 - 26 Oct" },
        drop(282, 169),
        { id: "truck", kind: "truck", x: 183, y: 178, title: o.callout, alert: o.calloutIcon, badge: true, open: true },
      ],
    },
    steps: [
      { title: "Order Placed", status: "complete", meta: "Fri, 23 Oct, 10:00 AM" },
      { title: "Picked Up", status: "complete", meta: "Fri, 24 Oct, 4:00 PM" },
      {
        title: "On the Way",
        status: "current",
        titleTone: "default",
        progress: o.progress,
        delayed: true,
        body: (
          <div className="transit">
            <div className="transit__group">
              <p className="transit__text">Order arrived at our Nanded facility</p>
              <p className="transit__date">Sun, 26 Oct, 4:00AM</p>
            </div>
            <div className="transit__highlight">
              <p className="transit__highlight-title">Order has left Nanded facility</p>
              <p className="transit__highlight-date">Sun, 26 Oct, 11:00AM</p>
            </div>
            <div className="transit__group">
              <p className="transit__text transit__text--muted">Next Stop - Adilabad</p>
              <p className="transit__date transit__date--muted">Expected by 25 - 26 Oct</p>
            </div>
          </div>
        ),
      },
      { title: "Out for Delivery", status: "upcoming" },
      { title: "Delivered", status: "upcoming" },
    ],
  };
}

const states: JourneyState[] = [
  {
    id: "placed",
    group: "Happy flow",
    deliveryBy: "28 Oct",
    label: "Order placed",
    focus: "pickup",
    beforePickup: true,
    card: "pickupDate",
    map: {
      view: "macro",
      routeLines: macroBase("80ecf1117e73e03c.svg", 35),
      markers: [
        { id: "n1", kind: "default", x: 119, y: 180, title: "Aurangabad Hub", sub: "Expected 25 Oct" },
        { id: "n2", kind: "default", x: 162, y: 201, title: "Nanded Hub", sub: "Expected 26 Oct" },
        { id: "n3", kind: "default", x: 217, y: 147, title: "Adilabad", sub: "Expected 27 Oct" },
        drop(292, 169),
        {
          id: "pickup",
          kind: "pickup",
          x: 71,
          y: 158,
          prefix: "Pickup:",
          title: "Govind Na...",
          full: "Govind Nagar_kurlapur",
          sub: "Expected by: 24 Oct",
          open: true,
        },
      ],
    },
    steps: [
      { title: "Order Placed", status: "complete", meta: "Fri, 23 Oct, 10:00 AM" },
      {
        title: "Pick Up",
        status: "current",
        meta: "Fri, 24 Oct, 4:00 PM",
        progress: 40,
        body: <p className="step-text">Our executive will pick up the order by 4:00PM, Today</p>,
      },
      { title: "On the Way", status: "upcoming" },
      { title: "Out for Delivery", status: "upcoming" },
      { title: "Delivered", status: "upcoming" },
    ],
  },
  {
    id: "pickup",
    group: "Happy flow",
    deliveryBy: "28 Oct",
    label: "Out for pickup",
    focus: "rider",
    beforePickup: true,
    card: "pickingUp",
    map: {
      view: "micro",
      pickupRoute: true,
      markers: [
        { id: "pickup", kind: "pickup", x: 266, y: 227, prefix: "Pickup:", title: "Govind Pur...", open: true },
        { id: "rider", kind: "rider", x: 96, y: 124, title: "24mins", sub: "9.5 KM away", open: true },
      ],
    },
    steps: [
      { title: "Order Placed", status: "complete", meta: "Fri, 23 Oct, 10:00 AM" },
      {
        title: "Out for Pickup",
        status: "current",
        meta: "Fri, 24 Oct, 4:00 PM",
        progress: 40,
        body: (
          <>
            <p className="step-text">Our executive Ramesh is on his way to pick up your order by 4:00PM today</p>
            <CallButton />
          </>
        ),
      },
      { title: "On the Way", status: "upcoming" },
      { title: "Out for Delivery", status: "upcoming" },
      { title: "Delivered", status: "upcoming" },
    ],
  },
  {
    id: "transit",
    group: "Happy flow",
    deliveryBy: "28 Oct",
    label: "In transit",
    focus: "truck",
    card: "deliveryDate",
    map: {
      view: "macro",
      routeLines: macroBase("e48f944fdb862811.svg", 25),
      markers: [
        { id: "n1", kind: "completed", x: 109, y: 180, title: "Aurangabad Hub", sub: "25 Oct, 9AM" },
        { id: "n2", kind: "completed", x: 152, y: 201, title: "Nanded Hub", sub: "26 Oct, 11AM" },
        { id: "n3", kind: "default", x: 207, y: 147, title: "Adilabad", sub: "Expected 26 Oct, 5PM" },
        drop(282, 169),
        { id: "truck", kind: "truck", x: 183, y: 178, title: "Khambala", sub: "26 Oct, 2PM", open: true },
        { id: "pickup", kind: "pickup", x: 61, y: 158, prefix: "Pickup:", title: "Govind Nagar", sub: "24 Oct, 4PM" },
      ],
    },
    steps: [
      { title: "Order Placed", status: "complete", meta: "Fri, 23 Oct, 10:00 AM" },
      { title: "Picked Up", status: "complete", meta: "Fri, 24 Oct, 4:00 PM" },
      {
        title: "On the Way",
        status: "current",
        titleTone: "default",
        progress: 72,
        body: (
          <div className="transit">
            <div className="transit__group">
              <p className="transit__text">Order arrived at our Nanded facility</p>
              <p className="transit__date">Sun, 26 Oct, 4:00 AM</p>
            </div>
            <div className="transit__highlight">
              <p className="transit__highlight-title">Order has left Nanded facility</p>
              <p className="transit__highlight-date">Sun, 26 Oct, 11:00 AM</p>
            </div>
            <div className="transit__distance">
              <img src={img("7c6b9e1b4d275140.svg")} alt="" width="1" height="12" />
              <span>216 KM to go</span>
              <img src={img("f8ecb6ca5d326a31.svg")} alt="" width="7.36" height="12.5" />
            </div>
            <div className="transit__group">
              <p className="transit__text transit__text--muted">Next Stop - Adilabad</p>
              <p className="transit__date transit__date--muted">Expected by Sun, 26 Oct, 5:00 PM</p>
            </div>
          </div>
        ),
      },
      { title: "Out for Delivery", status: "upcoming" },
      { title: "Delivered", status: "upcoming" },
    ],
  },
  {
    id: "facility",
    group: "Happy flow",
    deliveryBy: "28 Oct",
    label: "At nearby facility",
    focus: "warehouse",
    card: "deliveryDate",
    map: {
      view: "macro",
      routeLines: macroBase("454fc0e549e08b77.svg", 25),
      markers: [
        { id: "n1", kind: "completed", x: 109, y: 180, title: "Aurangabad Hub", sub: "25 Oct, 9AM" },
        { id: "n2", kind: "completed", x: 152, y: 201, title: "Nanded Hub", sub: "26 Oct, 11AM" },
        drop(282, 169),
        { id: "pickup", kind: "pickup", x: 61, y: 158, prefix: "Pickup:", title: "Govind Nagar", sub: "24 Oct, 4PM" },
        { id: "warehouse", kind: "warehouse", x: 207, y: 160, title: "Khambala Warehouse", sub: "27 Oct, 5PM", open: true },
      ],
    },
    steps: [
      { title: "Order Placed", status: "complete", meta: "Fri, 23 Oct, 10:00 AM" },
      { title: "Picked Up", status: "complete", meta: "Fri, 24 Oct, 4:00 PM" },
      {
        title: "On the Way",
        status: "current",
        titleTone: "default",
        progress: 70,
        body: (
          <div className="transit">
            <div className="transit__group">
              <p className="transit__text transit__text--muted">Order arrived at our facility near you - Adilabad</p>
              <p className="transit__date transit__date--muted">Sun, 26 Oct, 5:00 PM</p>
            </div>
            <div className="transit__highlight">
              <p className="transit__highlight-title">Order will be out for delivery soon</p>
            </div>
          </div>
        ),
      },
      { title: "Out for Delivery", status: "upcoming" },
      { title: "Delivered", status: "upcoming" },
    ],
  },
  {
    id: "out",
    group: "Happy flow",
    deliveryBy: "Today",
    label: "Out for delivery",
    focus: "rider",
    card: "arriving",
    map: {
      view: "micro",
      markers: [
        drop(265, 157),
        { id: "rider", kind: "rider", x: 93, y: 271, title: "Arriving Today", sub: "21 deliveries on the route", open: true },
      ],
    },
    steps: [
      { title: "Order Placed", status: "complete", meta: "Fri, 23 Oct, 10:00 AM" },
      { title: "Picked Up", status: "complete", meta: "Fri, 24 Oct, 4:00 PM" },
      { title: "On the Way", status: "complete", meta: "27th Oct", metaPlain: true },
      {
        title: "Out for Delivery",
        status: "current",
        meta: "Fri, 28 Oct, 1:00 PM",
        progress: 40,
        body: (
          <>
            <p className="step-text">Our executive Suresh is on his way to deliver your order by 4:00PM today</p>
            <CallButton />
          </>
        ),
      },
      { title: "Delivered", status: "upcoming" },
    ],
  },
  {
    id: "delivered",
    group: "Happy flow",
    deliveryBy: "Delivered, 28 Oct",
    label: "Delivered",
    focus: "delivered",
    card: "delivered",
    delivered: true,
    map: {
      view: "micro",
      markers: [{ ...drop(175, 179, "MG Road, Bangalore", null), id: "delivered" }],
    },
    steps: [
      { title: "Order Placed", status: "complete", meta: "Fri, 23 Oct, 10:00 AM" },
      { title: "Picked Up", status: "complete", meta: "Fri, 24 Oct, 4:00 PM" },
      { title: "On the Way", status: "complete", meta: "27th Oct", metaPlain: true },
      { title: "Out for Delivery", status: "complete", meta: "Fri, 27 Oct, 1:00 PM" },
      {
        title: "Delivered",
        status: "complete",
        titleTone: "green",
        check: true,
        meta: "Fri, 28 Oct, 1:00 PM",
        body: <p className="step-text">Your order has been delivered</p>,
      },
    ],
  },
  // ---------------------------------------------------------- delay cases
  {
    id: "delay-pickup-rain",
    group: "Delays",
    label: "Pickup delayed · rain",
    deliveryBy: "28 Oct",
    focus: "pickup",
    beforePickup: true,
    card: "delayPickup",
    delay: { tone: "rain", title: "Delay Alert: Heavy Rain", message: "Heavy rain in <City> is causing a slight delay in Pickup" },
    map: {
      view: "macro",
      routeLines: macroBase("80ecf1117e73e03c.svg", 35),
      markers: [
        { id: "n1", kind: "default", x: 119, y: 180, title: "Aurangabad Hub", sub: "Expected 26 Oct" },
        { id: "n2", kind: "default", x: 162, y: 201, title: "Nanded Hub", sub: "Expected 27 Oct" },
        { id: "n3", kind: "default", x: 217, y: 147, title: "Adilabad", sub: "Expected 28 Oct" },
        drop(292, 169),
        { id: "pickup", kind: "pickupDelay", x: 71, y: 158, title: "Delay due to rain", alert: "4fffcc9f2eb4582b.svg", open: true },
      ],
    },
    steps: [
      { title: "Order Placed", status: "complete", meta: "Fri, 23 Oct, 10:00 AM" },
      {
        title: "Pick Up Delayed",
        status: "current",
        titleTone: "amber",
        progress: 29,
        delayed: true,
        body: <p className="step-text">{"Due to <disruption reason> in <disruption city>, the pickup is slightly delayed"}</p>,
      },
      { title: "On the Way", status: "upcoming" },
      { title: "Out for Delivery", status: "upcoming" },
      { title: "Delivered", status: "upcoming" },
    ],
  },
  delayedTransit({
    id: "delay-transit-rain",
    label: "Transit delayed · rain",
    delay: { tone: "rain", title: "Delay Alert: Heavy Rain", message: "Heavy rain in <city> is causing a slight delay in transit." },
    callout: "Heavy rain near Nanded",
    calloutIcon: "34db588fb9bfab4a.svg",
    progress: 76,
  }),
  {
    id: "delay-ofd-rain",
    group: "Delays",
    label: "Delivery delayed · rain",
    deliveryBy: "30 Oct - 1 Nov",
    focus: "rider",
    card: "delayDelivery",
    delay: { tone: "rain", title: "Delay Alert: Heavy Rain", message: "Heavy rain in <City> is causing a slight delay in pickup" },
    map: {
      view: "micro",
      markers: [
        drop(264, 137),
        { id: "rider", kind: "rider", x: 92, y: 251, title: "Delay due to rain", alert: "4fffcc9f2eb4582b.svg", open: true },
      ],
    },
    steps: [
      { title: "Order Placed", status: "complete", meta: "Fri, 23 Oct, 10:00 AM" },
      { title: "Picked Up", status: "complete", meta: "Fri, 24 Oct, 4:00 PM" },
      { title: "On the Way", status: "complete", meta: "27th Oct", metaPlain: true },
      {
        title: "Delay in Delivery",
        status: "current",
        titleTone: "amber",
        progress: 55,
        delayed: true,
        body: (
          <div className="transit__group">
            <p className="transit__text">Our executive couldn’t reach you due to heavy rain in Nanded.</p>
            <p className="transit__date transit__date--muted">We’ll attempt delivery tomorrow between 2:00 and 5:00 PM.</p>
          </div>
        ),
      },
      { title: "Delivered", status: "upcoming" },
    ],
  },
  delayedTransit({
    id: "delay-ops",
    label: "Operation issue",
    delay: { tone: "ops", title: "Delay Alert: Operation Issue", message: "An operational issue at our <disruption city> facility is causing a slight delay in pickup." },
    callout: "Operation Error- Nanded",
    calloutIcon: "8169380de60a29dc.svg",
    progress: 134,
  }),
  delayedTransit({
    id: "delay-congestion",
    label: "Network congestion",
    delay: { tone: "ops", title: "Delay alert: Transit Delay", message: "Network congestion in <disruption city> is causing a slight delay in transit." },
    callout: "Operation Error- Nanded",
    calloutIcon: "8169380de60a29dc.svg",
    progress: 134,
  }),
  {
    id: "weight-mismatch",
    group: "Edge cases",
    label: "Weight mismatch",
    deliveryBy: "28 Oct",
    focus: "warehouse",
    card: "deliveryDate",
    hold: { actual: "15.1 KG", declared: "5 KG", excess: "10.1 KG", amount: "₹105" },
    map: {
      view: "macro",
      routeLines: macroBase("route-hold-nanded.svg", 25),
      markers: [
        { id: "pickup", kind: "pickup", x: 61, y: 158, prefix: "Pickup:", title: "Govind Nagar", sub: "24 Oct, 4PM" },
        { id: "n1", kind: "completed", x: 109, y: 180, title: "Aurangabad Hub", sub: "25 Oct, 9AM" },
        { id: "n3", kind: "default", x: 207, y: 147, title: "Adilabad", sub: "Expected 25 - 26 Oct" },
        drop(282, 169),
        { id: "warehouse", kind: "warehouse", x: 152, y: 214, title: "Package on hold", alert: "0d5da51c86b9c2da.svg", badge: true, open: true },
      ],
    },
    steps: [
      { title: "Order Placed", status: "complete", meta: "Fri, 23 Oct, 10:00 AM" },
      { title: "Picked Up", status: "complete", meta: "Fri, 24 Oct, 4:00 PM" },
      {
        title: "On the Way",
        status: "current",
        titleTone: "default",
        progress: 134,
        delayed: true,
        body: (
          <div className="transit">
            <div className="transit__group">
              <p className="transit__text">Order arrived at our Nanded facility</p>
              <p className="transit__date">Sun, 26 Oct, 4:00AM</p>
            </div>
            <div className="transit__highlight">
              <p className="transit__highlight-title">Order has left Nanded facility</p>
              <p className="transit__highlight-date">Sun, 26 Oct, 11:00AM</p>
            </div>
            <p className="transit__hold">Your package is on hold due to weight mismatch.</p>
            <div className="transit__group">
              <p className="transit__text transit__text--muted">Next Stop - Adilabad</p>
              <p className="transit__date transit__date--muted">Expected by 25 - 26 Oct</p>
            </div>
          </div>
        ),
      },
      { title: "Out for Delivery", status: "upcoming" },
      { title: "Delivered", status: "upcoming" },
    ],
  },
];

/* ---------------------------------------------------------------- small pieces */

function CallButton() {
  return (
    <a className="call-button" href="tel:+910000000000">
      <img src={img("a13235f388412ad3.svg")} alt="" width="20" height="20" />
      Call Executive
    </a>
  );
}

function Tooltip({ marker, full }: { marker: Marker; full: boolean }) {
  const chevron = !!marker.full && !full;
  if (marker.alert) {
    return (
      <span className="tooltip tooltip--alert">
        <span className="tooltip__alert">
          <span className="tooltip__alert-icon">
            <img src={img(marker.alert)} alt="" width="13.33" height="13.33" />
          </span>
          {marker.title}
        </span>
        <img className="tooltip__arrow" src={img("d75c2347dac1f0be.svg")} alt="" width="7.87" height="3.77" />
      </span>
    );
  }
  return (
    <span className={`tooltip ${chevron ? "tooltip--chevron" : ""}`}>
      <span className="tooltip__title">
        <span key={full ? "full" : "short"} className="tooltip__name">
          {marker.prefix && <span className="tooltip__prefix">{marker.prefix}</span>}
          <b>{full && marker.full ? marker.full : marker.title}</b>
        </span>
        {chevron && (
          <span className="tooltip__chev">
            <img src={img("94bf63cb790f002e.svg")} alt="" width="8" height="8" />
          </span>
        )}
      </span>
      {marker.sub && <span className="tooltip__sub">{marker.sub}</span>}
      <img className="tooltip__arrow" src={img("5070c14de1c722f5.svg")} alt="" width="7.87" height="3.77" />
    </span>
  );
}

function TruckIcon() {
  const part = (src: string, left: number, top: number, box: number, w: number, h: number, rot = 135) => (
    <span className="truck__part" style={{ left, top, width: box, height: box }}>
      <img src={img(src)} alt="" style={{ width: w, height: h, transform: `rotate(${rot}deg)` }} />
    </span>
  );
  return (
    <span className="truck">
      <img className="truck__ring" src={img("d30e845e3d481e09.svg")} alt="" width="32" height="32" />
      <img className="truck__fill" src={img("5b57b0d0c9d87346.svg")} alt="" width="25.99" height="25.99" />
      {part("2cf91faf628a82ed.svg", 7.54, 11.27, 13.45, 10.956, 8.068)}
      {part("7e272eab0e93f953.svg", 16.17, 7.47, 8.562, 5.766, 6.342)}
      {part("bcfbdf91a4a27483.svg", 18.4, 8.76, 5.039, 2.218, 4.908)}
      {part("5e72baa2f349c89b.svg", 10.2, 13.85, 8.154, 7.318, 4.214)}
      <span className="truck__tick" style={{ left: 8.43, top: 19.63 }} />
      <span className="truck__tick" style={{ left: 11.57, top: 22.77 }} />
    </span>
  );
}

/** Device status bar from the design (time, wifi, cellular, battery). */
function StatusBar() {
  return (
    <div className="status-bar map-ui" aria-hidden="true">
      <span className="status-bar__time">12:30</span>
      <span className="status-bar__right">
        <span className="sb-icon">
          <img src={img("77b176190735f4fb.svg")} alt="" width="14.57" height="10.69" />
        </span>
        <span className="sb-icon">
          <img className="sb-cell" src={img("191ca6d5555e1938.svg")} alt="" width="9.28" height="9.28" />
        </span>
        <span className="sb-icon sb-battery">
          <img src={img("458e406f39c9ed04.svg")} alt="" width="7.16" height="11.42" />
          <img className="sb-battery__fill" src={img("46d2a6575071a038.svg")} alt="" width="7.16" height="8.18" />
        </span>
        <span className="status-bar__pct">78%</span>
      </span>
    </div>
  );
}

function MarkerGlyph({ kind, badge }: { kind: MarkerKind; badge?: boolean }) {
  if (badge) {
    return (
      <span className="glyph-badged">
        <MarkerGlyph kind={kind} />
        <span className="glyph-badge">
          <img src={img("76d0a8b9266ee7db.svg")} alt="" width="16" height="16" />
        </span>
      </span>
    );
  }
  switch (kind) {
    case "default":
      return <span className="dot dot--default" />;
    case "completed":
      return <span className="dot dot--completed" />;
    case "pickup":
      return (
        <span className="glyph glyph--pickup">
          <img src={img("7de8c65b41bc6b2f.svg")} alt="" width="16.86" height="16.86" />
        </span>
      );
    case "pickupDelay":
      return (
        <span className="glyph glyph--pickup">
          <img src={img("0728336106841430.svg")} alt="" width="16.86" height="16.86" />
        </span>
      );
    case "drop":
      return (
        <span className="glyph glyph--drop">
          <img src={img("8d9aaace7d4bf4ce.svg")} alt="" width="38.6" height="38.6" />
        </span>
      );
    case "truck":
      return <TruckIcon />;
    case "warehouse":
      return <img className="glyph--32" src={img("11363381e486d3f3.svg")} alt="" width="32" height="32" />;
    case "rider":
      return <img className="glyph--32" src={img("4bfd210746c784c3.svg")} alt="" width="32" height="32" />;
  }
}

/* ---------------------------------------------------------------- map */

type SheetMode = "compact" | "default" | "expanded";

const BG = {
  macro: { x0: -27.95, y0: -50, w: 435.9, h: 502.06 },
  micro: { x0: 180 - 352.73, y0: 0, w: 705.47, h: 503.62 },
};
const MIN_Z = 1;
const MAX_Z = 3.5;
const FOCUS_Z = 2.4;
/** Extra top space added above the design's 24px status bar so the header clears phone notches. */
const STATUS_EXTRA = 24;
const MAP_DEFAULT_H = 333;
const MAP_COMPACT_H = 132;
/** Smallest the map gets while the sheet scrolls up: sheet top (MAP_MIN_H - 28) lands 8px below the nav row (ends at 96px). */
const MAP_MIN_H = 132;

/** Map camera: zoom plus the design-space point shown at the viewport centre (cy null = top-anchored). */
type View = { z: number; cx: number; cy: number | null };
const HOME: View = { z: 1, cx: 180, cy: null };

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 360, h: 309 });
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
}

function MapView({
  state,
  mode,
  setMode,
  height,
  instant,
  collapse,
  collapseMax,
  topOffset,
}: {
  state: JourneyState;
  mode: SheetMode;
  setMode: (m: SheetMode) => void;
  /** Current map height (driven by mode, sheet drag and sheet scroll). */
  height: number;
  /** Follow height changes immediately (scroll/drag) instead of animating. */
  instant: boolean;
  /** How far (px) the sheet has lifted the map below its resting height, and the maximum it can. */
  collapse: number;
  collapseMax: number;
  /** Top inset of the camera at rest: room for the status bar, or 0 when a delay banner sits above the map. */
  topOffset: number;
}) {
  const [ref, size] = useElementSize<HTMLElement>();
  const expanded = mode === "expanded";
  const [view, setView] = useState<View>(HOME);
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [fullName, setFullName] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const moved = useRef(false);
  const gesture = useRef<{ dist: number; mx: number; my: number } | null>(null);

  const cfg = state.map;
  const bg = BG[cfg.view];

  useEffect(() => {
    setOpen(new Set(cfg.markers.filter((m) => m.open).map((m) => m.id)));
    setFullName(null);
  }, [state.id, cfg.markers]);

  // Expanding zooms the camera onto the shipment's current location.
  useEffect(() => {
    if (!expanded) {
      setView(HOME);
      return;
    }
    const f = cfg.markers.find((m) => m.id === state.focus) ?? cfg.markers[0];
    setView({ z: FOCUS_Z, cx: f.x, cy: f.y - 24 });
  }, [expanded, state.id, state.focus, cfg.markers]);

  // Prototype: the full pickup name shows for 3s, then the tooltip truncates again.
  useEffect(() => {
    if (!fullName) return;
    const t = setTimeout(() => setFullName(null), 3000);
    return () => clearTimeout(t);
  }, [fullName]);

  const W = size.w;
  const H = size.h;
  const cover = Math.max(W / bg.w, H / bg.h);
  const base = Math.max(1, cover);
  // As the sheet rises the map zooms out slightly (where the image allows) and re-centres into the smaller area.
  const lift = collapseMax > 0 ? clamp(collapse / collapseMax, 0, 1) : 0;
  const scaleFor = (z: number) => Math.max(base * z * (1 - 0.08 * lift), cover);

  const compute = (v: View) => {
    const S = scaleFor(v.z);
    let tx = W / 2 - v.cx * S;
    let ty = v.cy == null ? topOffset - collapse * 0.5 : H / 2 - v.cy * S;
    tx = clamp(tx, W - (bg.x0 + bg.w) * S, -bg.x0 * S);
    ty = clamp(ty, H - (bg.y0 + bg.h) * S, -bg.y0 * S);
    return { S, tx, ty };
  };
  const toView = (S: number, tx: number, ty: number, z: number): View => ({ z, cx: (W / 2 - tx) / S, cy: (H / 2 - ty) / S });

  const { S, tx, ty } = compute(view);

  const zoomAt = (factor: number, fx: number, fy: number) =>
    setView((v) => {
      const c = compute(v);
      const z = clamp(v.z * factor, MIN_Z, MAX_Z);
      const S2 = scaleFor(z);
      const tx2 = fx - ((fx - c.tx) / c.S) * S2;
      const ty2 = fy - ((fy - c.ty) / c.S) * S2;
      const cc = compute(toView(S2, tx2, ty2, z));
      return toView(cc.S, cc.tx, cc.ty, z);
    });

  const panBy = (dx: number, dy: number) =>
    setView((v) => {
      const c = compute(v);
      const cc = compute(toView(c.S, c.tx + dx, c.ty + dy, v.z));
      return toView(cc.S, cc.tx, cc.ty, v.z);
    });

  const local = (e: { clientX: number; clientY: number }) => {
    const r = ref.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const isUi = (t: EventTarget) => !!(t as HTMLElement).closest(".map-ui, .marker");

  const onPointerDown = (e: ReactPointerEvent) => {
    moved.current = false;
    if (!expanded || isUi(e.target)) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, local(e));
    gesture.current = null;
    setDragging(true);
  };

  const onPointerMove = (e: ReactPointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const p = local(e);
    pointers.current.set(e.pointerId, p);
    const pts = [...pointers.current.values()];
    if (pts.length === 1) {
      const dx = p.x - prev.x;
      const dy = p.y - prev.y;
      if (Math.abs(dx) + Math.abs(dy) > 1) moved.current = true;
      panBy(dx, dy);
    } else if (pts.length >= 2) {
      moved.current = true;
      const [a, b] = pts;
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      if (gesture.current) {
        panBy(mx - gesture.current.mx, my - gesture.current.my);
        zoomAt(dist / gesture.current.dist, mx, my);
      }
      gesture.current = { dist, mx, my };
    }
  };

  const onPointerUp = (e: ReactPointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) gesture.current = null;
    if (pointers.current.size === 0) setDragging(false);
  };

  const onMarker = (m: Marker) => {
    if (moved.current) return;
    if (m.full && open.has(m.id) && fullName !== m.id) {
      setFullName(m.id);
      return;
    }
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(m.id)) n.delete(m.id);
      else n.add(m.id);
      return n;
    });
  };

  return (
    <div className="map-slot">
      <section
        ref={ref}
        className={`map map--${mode} ${dragging || instant ? "is-dragging" : ""}`}
        style={{ height }}
        aria-label={cfg.view === "macro" ? "Shipment route map" : "Field executive map"}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onWheel={(e: ReactWheelEvent) => {
          if (!expanded) return;
          const p = local(e);
          zoomAt(Math.exp(-e.deltaY * 0.0025), p.x, p.y);
        }}
        onClick={(e) => {
          // Prototype: tapping the map in its resting state opens the expanded view.
          if (!expanded && mode === "default" && !isUi(e.target)) setMode("expanded");
        }}
        onDoubleClick={(e) => {
          if (!expanded || isUi(e.target)) return;
          const p = local(e);
          zoomAt(1.6, p.x, p.y);
        }}
      >
        <div className="map__layer" style={{ transform: `translate(${tx}px, ${ty}px) scale(${S})`, ["--inv" as string]: 1 / S }}>
          <img
            className={`map__bg ${cfg.view === "micro" ? "map__bg--micro" : ""}`}
            src={img(cfg.view === "macro" ? "03c0be16aaae484d.png" : "58190dc11ba5d1bc.png")}
            alt=""
            style={{ left: bg.x0, top: bg.y0, width: bg.w, height: bg.h }}
            draggable={false}
          />

          {cfg.routeLines && (
            <img className="map__route" src={img(cfg.routeLines.src)} alt="" width="218.91" height="99.56" style={{ left: cfg.routeLines.x, top: 98.25 }} draggable={false} />
          )}

          {cfg.pickupRoute && (
            <>
              <img className="map__route" src={img("450142b41ea83657.svg")} alt="" width="169.37" height="140.35" style={{ left: 94.95, top: 89.39 }} draggable={false} />
              <img className="map__route" src={img("df9c707774bb844d.svg")} alt="" width="167.91" height="135.28" style={{ left: 95.64, top: 92.17 }} draggable={false} />
            </>
          )}

          {cfg.markers.map((m) => {
            const isOpen = open.has(m.id);
            return (
              <button
                key={`${state.id}-${m.id}`}
                className={`marker marker--${m.kind} ${isOpen ? "is-open" : ""}`}
                style={{ left: m.x, top: m.y }}
                onClick={() => onMarker(m)}
                aria-label={`${m.prefix ?? ""}${m.full ?? m.title}${m.sub ? `, ${m.sub}` : ""}`}
                aria-expanded={isOpen}
              >
                {isOpen && <Tooltip marker={m} full={fullName === m.id} />}
                <MarkerGlyph kind={m.kind} badge={m.badge} />
              </button>
            );
          })}
        </div>

        {/* Scroll-linked blur over the map: fades in as the sheet lifts the map toward its minimum height. */}
        <div className="map__blur" style={{ opacity: lift }} aria-hidden="true" />

        {mode !== "compact" && (
          // Sits just above the sheet; fades out as soon as the sheet starts lifting.
          <div
            className={`map-controls map-ui ${lift > 0.25 ? "is-hidden" : ""}`}
            style={{ opacity: clamp(1 - lift * 4, 0, 1) }}
          >
            {expanded && (
              <div className="zoom-stack">
                <button aria-label="Zoom in" onClick={() => zoomAt(1.5, W / 2, H / 2)} disabled={view.z >= MAX_Z}>
                  +
                </button>
                <button aria-label="Zoom out" onClick={() => zoomAt(1 / 1.5, W / 2, H / 2)} disabled={view.z <= MIN_Z}>
                  −
                </button>
              </div>
            )}
            <button
              className="round-btn round-btn--outline"
              aria-label={expanded ? "Collapse map" : "Expand map"}
              onClick={() => setMode(expanded ? "default" : "expanded")}
            >
              <img src={img(expanded ? "ea420f6749b9960c.svg" : "cbdacaa46420029a.svg")} alt="" width="18" height="18" />
            </button>
          </div>
        )}

        {expanded && <p className="map-hint map-ui">Pinch, scroll or drag to explore</p>}
      </section>
    </div>
  );
}

/* ---------------------------------------------------------------- summary card */

function CallUs() {
  return (
    <a className="call-us" href="tel:+918069856101">
      <span className="call-us__icon">
        <img src={img("56d40da9bb591056.svg")} alt="" width="16" height="16" />
      </span>
      Call Us
    </a>
  );
}

/** B2C product line: truncated with "more", expands to the full name with "less". */
function ProductLine() {
  const [open, setOpen] = useState(false);
  return (
    <button className={`product-line ${open ? "is-open" : ""}`} onClick={() => setOpen(!open)} aria-expanded={open}>
      {open ? "MARS OU SPF50 PA++++ High Coverage Liquid Foundation | Blemish Free & Blendable Foundation for Makeup (40ml) " : "MARS OU SPF50 PA++++ High Covera... "}
      <span className="product-line__toggle">{open ? "less" : "more"}</span>
    </button>
  );
}

function SummaryCard({ type }: { type: JourneyState["card"] }) {
  const delivered = type === "delivered";
  const delayed = type === "delayPickup" || type === "delayDelivery";
  const pickedUp = type === "deliveryDate" || type === "arriving" || type === "delayDelivery";

  return (
    <article className={`summary ${delivered ? "summary--delivered" : ""}`}>
      <div className="summary__top">
        {pickedUp && (
          <span className="picked-pill">
            <span className="picked-pill__icon">
              <img src={img("f5070b02a318ca25.svg")} alt="" width="12" height="12" />
            </span>
            Order picked up on 24 October
          </span>
        )}

        {type === "pickupDate" && (
          <div>
            <p className="summary__label">Expected Pickup Date</p>
            <p className="summary__date">24 Oct</p>
          </div>
        )}
        {type === "deliveryDate" && (
          <div>
            <p className="summary__label">Expected Delivery Date</p>
            <div className="summary__row">
              <p className="summary__date">28 Oct</p>
              <span className="days-badge">2 Days Left</span>
            </div>
          </div>
        )}
        {delayed && (
          <div className="summary__status-block">
            <div className="summary__label-row">
              <p className="summary__label">{type === "delayPickup" ? "Expected Pickup Date" : "Expected Delivery Date"}</p>
              <CallUs />
            </div>
            <p className="summary__date">{type === "delayPickup" ? "25 - 26 Oct" : "30 Oct - 1 Nov"}</p>
          </div>
        )}
        {type === "pickingUp" && <p className="summary__date summary__date--green">Picking up Today</p>}
        {type === "arriving" && <p className="summary__date summary__date--green">Arriving Today</p>}
        {delivered && (
          <div className="summary__delivered-head">
            <div className="summary__row">
              <p className="summary__date summary__date--white">Order Delivered</p>
              <span className="delivered-icon">
                <img src={img("199beeede75105be.svg")} alt="" width="24" height="24" />
              </span>
            </div>
            <span className="early-pill">
              <img src={img("c37e296d8ea3b878.svg")} alt="" width="12" height="12" />
              2 days early delivery
            </span>
          </div>
        )}
      </div>

      <img
        className="summary__divider"
        src={img(delivered ? "3976e8d82a20453f.svg" : "5234e0c152a994b9.svg")}
        alt=""
        width="296"
        height="1"
      />

      <div className="summary__details">
        <p className="summary__name">{delayed ? "Amazon" : "Nikhil Ranka"}</p>
        {delayed ? <ProductLine /> : <p className="summary__category">Consumables - Box/Carton</p>}
      </div>
      <p className="summary__awb">
        <span>AWB</span> <span>#2974923478831</span>
      </p>
    </article>
  );
}

/** Weight mismatch: what was declared against what was weighed, and the amount that releases the parcel. */
function MismatchCard({ hold, toast }: { hold: NonNullable<JourneyState["hold"]>; toast: (m: string) => void }) {
  return (
    <article className="mismatch">
      <div className="mismatch__head">
        <p className="mismatch__title">
          <span className="mismatch__icon">
            <img src={img("76d0a8b9266ee7db.svg")} alt="" width="16" height="16" />
          </span>
          Weight Mismatch Found!
        </p>
        <p className="mismatch__body">
          The actual chargeable weight exceeds the declared chargeable weight. Please pay the additional shipping charges to proceed.
        </p>
      </div>
      <div className="mismatch__weights">
        <div className="mismatch__box mismatch__box--pair">
          <div className="mismatch__figure">
            <span className="mismatch__label">Actual</span>
            <span className="mismatch__value">{hold.actual}</span>
          </div>
          <span className="mismatch__rule" aria-hidden="true" />
          <div className="mismatch__figure">
            <span className="mismatch__label">Declared</span>
            <span className="mismatch__value">{hold.declared}</span>
          </div>
        </div>
        <div className="mismatch__box mismatch__box--excess">
          <div className="mismatch__figure">
            <span className="mismatch__label">Excess Weight</span>
            <span className="mismatch__value">{hold.excess}</span>
          </div>
        </div>
      </div>
      <div className="mismatch__action">
        <button className="mismatch__pay" onClick={() => toast("Payment flow opens here")}>
          Pay {hold.amount}
        </button>
      </div>
    </article>
  );
}

/* ---------------------------------------------------------------- timeline */

function Timeline({ steps }: { steps: Step[] }) {
  return (
    <ol className="timeline">
      {steps.map((step, i) => {
        const last = i === steps.length - 1;
        const tone =
          step.status === "upcoming"
            ? "muted"
            : step.titleTone === "amber"
              ? "amber"
              : step.titleTone === "green" || (step.status === "current" && step.titleTone !== "default")
                ? "green"
                : "default";
        return (
          <li key={step.title} className={`step step--${step.status}`} aria-current={step.status === "current" ? "step" : undefined}>
            <span className="step__rail" aria-hidden="true">
              {step.status === "upcoming" ? (
                <img className="step__dot step__dot--upcoming" src={img("bfa0922d73b32616.svg")} alt="" width="8" height="8" />
              ) : step.status === "current" ? (
                <span className="step__dot step__dot--current">
                  <img src={img("d82906d9cd4f7f19.svg")} alt="" width="1.78" height="1.78" />
                </span>
              ) : (
                <span className="step__dot step__dot--complete" />
              )}
              {!last && (
                <span className={`step__bar step__bar--${step.status}`}>
                  {step.status === "current" && (
                    <span className={`step__fill ${step.delayed ? "step__fill--delayed" : ""}`} style={{ height: step.progress ?? 40 }} />
                  )}
                </span>
              )}
            </span>

            <div className="step__content">
              <div className="step__head">
                <span className={`step__title step__title--${tone}`}>{step.title}</span>
                {step.check && (
                  <span className="step__check">
                    <img src={img("a2b72d9d24cee9f2.svg")} alt="" width="16" height="16" />
                  </span>
                )}
                {step.meta && (
                  <span className="step__meta">
                    | {step.metaPlain ? step.meta : <em>{step.meta}</em>}
                  </span>
                )}
              </div>
              {step.body && <div className="step__body">{step.body}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function maskPhone(digits: string) {
  const d = digits.replace(/\D/g, "");
  return d.length >= 4 ? `${d.slice(0, 2)}XXXXXX${d.slice(-2)}` : d;
}

function OrderDetails({ deliveryBy, toast }: { deliveryBy: string; toast: (m: string) => void }) {
  const [address, setAddress] = useState("Unit 4, Sample Business Park, Indiranagar, Bengaluru, Karnataka - 560038");
  const [secondary, setSecondary] = useState<string | null>(null);
  const [sheet, setSheet] = useState<"address" | "phone" | null>(null);
  const [draft, setDraft] = useState("");

  const open = (which: "address" | "phone") => {
    setDraft(which === "address" ? address : (secondary ?? ""));
    setSheet(which);
  };
  const phoneValid = draft.replace(/\D/g, "").length === 10;

  return (
    <div className="od">
      <div className="od-address">
        <img className="od-address__rail" src={img("52efae0e5ba7e984.svg")} alt="" width="36" height="170.27" />
        <div className="od-address__stops">
          <div className="od-stop od-stop--pickup">
            <p className="od-stop__name">Akash Kumar</p>
            <p className="od-stop__addr">Flat 12, Sample Residency, Domlur, Bengaluru, Karnataka - 560071</p>
            <p className="od-stop__meta">
              <span className="od-stop__tag">HOME</span> | 79XXXXXX79
            </p>
          </div>

          <div className="od-stop od-stop--drop">
            <div className="od-stop__head">
              <p className="od-stop__name">Vishal Singh</p>
              <button className="od-update" onClick={() => open("address")}>
                Update
                <span className="od-update__icon">
                  <img src={img("a1f56631e6f99464.svg")} alt="" width="13.33" height="13.33" />
                </span>
              </button>
            </div>
            <p className="od-stop__addr od-stop__addr--pre">{address}</p>
            <p className="od-stop__meta">
              <span className="od-stop__tag">WORK</span> | 79XXXXXX79
              {secondary && (
                <>
                  {" · "}
                  <span className="od-stop__tag">ALT</span> | {maskPhone(secondary)}
                </>
              )}
            </p>
            <button className="od-add-btn" onClick={() => open("phone")}>
              <span className="od-add-btn__icon">
                <img src={img("7676bf5f1042953f.svg")} alt="" width="12" height="12" />
              </span>
              {secondary ? "Change Secondary Number" : "Add Secondary Number"}
            </button>
          </div>
        </div>
      </div>

      <section className="od-section">
        <h3 className="od-section__title">Shipping Details</h3>
        <div className="od-card od-card--shipping">
          <div className="od-row">
            <span className="od-row__label">Weight</span>
            <span className="od-row__value od-row__value--size">
              <span className="size-chip">XS</span>
              Upto 0.5Kg
            </span>
          </div>
          <img className="od-divider" src={img("52a79313597f4d35.svg")} alt="" width="297" height="1" />
          <div className="od-row">
            <span className="od-row__label">Delivery Type</span>
            <span className="od-row__value">Surface</span>
          </div>
          <img className="od-divider" src={img("52a79313597f4d35.svg")} alt="" width="297" height="1" />
          <div className="od-row">
            <span className="od-row__label">Delivery by</span>
            <span className="od-row__value">{deliveryBy}</span>
          </div>
        </div>
      </section>

      <section className="od-section">
        <h3 className="od-section__title">Payment Details</h3>
        <div className="od-card">
          <div className="od-row">
            <span className="od-row__label">Amount Paid</span>
            <span className="od-row__value">₹450</span>
          </div>
          <img className="od-divider" src={img("52a79313597f4d35.svg")} alt="" width="297" height="1" />
          <div className="od-row">
            <span className="od-row__label">Mode of Payment</span>
            <span className="od-row__value">Online</span>
          </div>
          <img className="od-divider" src={img("52a79313597f4d35.svg")} alt="" width="297" height="1" />
          <div className="od-row">
            <span className="od-row__label">Invoice</span>
            <button className="od-row__value od-row__link" onClick={() => toast("Invoice downloaded")}>
              Download
            </button>
          </div>
        </div>
      </section>

      {sheet === "address" && (
        <BottomSheet title="Update delivery address" onClose={() => setSheet(null)}>
          <form
            className="od-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!draft.trim()) return;
              setAddress(draft.trim());
              setSheet(null);
              toast("Delivery address updated");
            }}
          >
            <label className="sheet__label" htmlFor="od-address">
              Address for Vishal Singh
            </label>
            <textarea id="od-address" className="sheet__input" rows={3} value={draft} onChange={(e) => setDraft(e.target.value)} autoFocus />
            <div className="sheet__actions">
              <button type="button" className="btn btn--ghost" onClick={() => setSheet(null)}>
                Cancel
              </button>
              <button type="submit" className="btn btn--dark" disabled={!draft.trim()}>
                Save address
              </button>
            </div>
          </form>
        </BottomSheet>
      )}

      {sheet === "phone" && (
        <BottomSheet title="Secondary number" onClose={() => setSheet(null)}>
          <form
            className="od-form"
            onSubmit={(e) => {
              e.preventDefault();
              if (!phoneValid) return;
              setSecondary(draft.replace(/\D/g, ""));
              setSheet(null);
              toast("Secondary number added");
            }}
          >
            <label className="sheet__label" htmlFor="od-phone">
              Our delivery partner will call this number if the primary one is unreachable
            </label>
            <div className="od-phone">
              <span className="od-phone__code">+91</span>
              <input
                id="od-phone"
                className="od-phone__input"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                placeholder="10-digit mobile number"
                value={draft}
                onChange={(e) => setDraft(e.target.value.replace(/\D/g, ""))}
                autoFocus
              />
            </div>
            <div className="sheet__actions">
              <button type="button" className="btn btn--ghost" onClick={() => setSheet(null)}>
                Cancel
              </button>
              <button type="submit" className="btn btn--dark" disabled={!phoneValid}>
                Save number
              </button>
            </div>
          </form>
        </BottomSheet>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- instructions */

type Recording = { seconds: number };

/** Longest voice note, as in the design ("Max 30s"). */
const MAX_VOICE_SECONDS = 30;

function formatTime(s: number) {
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

function DeliveryInstructions() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoFlow, setPhotoFlow] = useState(false);
  const [voice, setVoice] = useState<Recording | null>(null);
  const [sheet, setSheet] = useState(false);

  return (
    <section className="instructions">
      <div>
        <div className="instructions__title">
          <h2>Add Delivery Instructions</h2>
          <span className="new-badge">NEW</span>
        </div>
        <p className="instructions__sub">Help our delivery partner find you easily</p>
      </div>

      <div className="instructions__cards">
        <button
          className="instr-card"
          onClick={() => setPhotoFlow(true)}
          aria-label={photos.length ? "Edit door or building photos" : "Add door or building photo"}
        >
          <span className="instr-card__top">
            <span className="instr-card__icon">
              <img src={img("9e8a02c845836d40.svg")} alt="" width="20" height="20" />
            </span>
            {photos.length > 0 && <span className="instr-card__edit">Edit</span>}
          </span>
          <span className="instr-card__label">
            Door/building photo
            {photos.length > 0 && (
              <span className="photo-stack">
                {photos.map((p) => (
                  <img key={p.id} src={p.src} alt="" />
                ))}
              </span>
            )}
          </span>
        </button>
        <button className="instr-card" onClick={() => setSheet(true)} aria-label={voice ? "Edit voice directions" : "Record directions"}>
          <span className="instr-card__top">
            <span className="instr-card__icon">
              <img src={img("b66f5912d550b1f5.svg")} alt="" width="20" height="20" />
            </span>
            {voice && <span className="instr-card__edit">Edit</span>}
          </span>
          <span className="instr-card__label">
            Record directions
            {voice && (
              <span className="voice-badge">
                <img src={img("caret-right-red.svg")} alt="" width="12" height="12" />
                {formatTime(voice.seconds)}
              </span>
            )}
          </span>
        </button>
      </div>

      {/* Portalled: the tracking sheet is transformed, which would pin these overlays to it, not the screen. */}
      {photoFlow && createPortal(<PhotoFlow saved={photos} onClose={() => setPhotoFlow(false)} onSave={setPhotos} />, document.body)}
      {sheet && createPortal(<VoiceSheet initial={voice} onClose={() => setSheet(false)} onSave={setVoice} />, document.body)}
    </section>
  );
}

/* ---------------------------------------------------------------- door / building photos (Figma 4353:144766 and on) */

type PhotoKind = "door" | "building";
type Photo = { id: number; src: string; kind: PhotoKind; status: "uploading" | "done" | "failed"; failNext?: boolean };
type PhotoStep = { view: "source" } | { view: "camera"; shot: boolean } | { view: "kind"; src: string; kind: PhotoKind | null } | { view: "list" };

/** Up to three photos, as the design's three slots. */
const MAX_PHOTOS = 3;
/** What the simulated camera sees: the photo used in the design. */
const CAMERA_PHOTO = img("door-photo.jpg");
const UPLOAD_MS = 1400;

let nextPhotoId = 1;
/** The second photo added fails once per visit, so the designed retry state can be seen. */
let uploadFailureShown = false;

const PHOTO_KINDS: { id: PhotoKind; title: string; body: string; icon: string; iconOn: string }[] = [
  { id: "door", title: "My Door", body: "Front door, apartment number, doorbell, or hallway", icon: "593b8d1bda36adab.svg", iconOn: "087c83bea455b7ae.svg" },
  {
    id: "building",
    title: "Building or Main Entrance",
    body: "Main entrance, gate, lobby, sign, or parking lot",
    icon: "4d8d9d709919dd61.svg",
    iconOn: "buildings-red.svg",
  },
];

/**
 * Add door or building photos, as designed: Add Photo (camera or library) → camera → confirm →
 * pick what the photo shows → it uploads into the "Add Door/Building image" sheet (up to three,
 * remove, retry a failed one) → Add Photos saves them to the tile. Edit reopens that sheet.
 */
function PhotoFlow({ saved, onClose, onSave }: { saved: Photo[]; onClose: () => void; onSave: (p: Photo[]) => void }) {
  const [draft, setDraft] = useState<Photo[]>(saved);
  const [step, setStep] = useState<PhotoStep>(saved.length ? { view: "list" } : { view: "source" });
  const [flash, setFlash] = useState(false);
  const [error, setError] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // Uploads finish after a moment; a photo marked to fail comes back failed instead.
  useEffect(() => {
    if (!draft.some((p) => p.status === "uploading")) return;
    const t = setTimeout(() => {
      setDraft((d) => {
        if (d.some((p) => p.status === "uploading" && p.failNext)) setError(true);
        return d.map((p) => (p.status !== "uploading" ? p : p.failNext ? { ...p, status: "failed", failNext: false } : { ...p, status: "done" }));
      });
    }, UPLOAD_MS);
    return () => clearTimeout(t);
  }, [draft]);

  useEffect(() => {
    if (!error) return;
    const t = setTimeout(() => setError(false), 3000);
    return () => clearTimeout(t);
  }, [error]);

  useEffect(() => {
    if (!flash) return;
    const t = setTimeout(() => setFlash(false), 260);
    return () => clearTimeout(t);
  }, [flash]);

  // The camera is full-screen and dark, so the home indicator goes dark with it.
  const dark = step.view === "camera";
  useEffect(() => {
    document.documentElement.classList.toggle("camera-open", dark);
    return () => document.documentElement.classList.remove("camera-open");
  }, [dark]);

  /** Leaving a step without a photo: back to the photo list if there is one, else out. */
  const back = () => (draft.length ? setStep({ view: "list" }) : onClose());

  const add = (src: string, kind: PhotoKind) => {
    const failNext = !uploadFailureShown && draft.length === 1;
    if (failNext) uploadFailureShown = true;
    setDraft((d) => [...d, { id: nextPhotoId++, src, kind, status: "uploading", failNext }]);
    setStep({ view: "list" });
  };
  const retry = (id: number) => {
    setError(false);
    setDraft((d) => d.map((p) => (p.id === id ? { ...p, status: "uploading" } : p)));
  };
  const remove = (id: number) => setDraft((d) => d.filter((p) => p.id !== id));

  const uploading = draft.some((p) => p.status === "uploading");
  const canSave = !uploading && (draft.some((p) => p.status === "done") || saved.length > 0);

  useEscape(() => {
    if (step.view === "camera") setStep(step.shot ? { view: "camera", shot: false } : { view: "source" });
    else if (step.view === "list") onClose();
    else back();
  });

  const fileInput = (
    <input
      ref={fileRef}
      type="file"
      accept="image/*"
      hidden
      onChange={(e) => {
        const f = e.target.files?.[0];
        if (f) setStep({ view: "kind", src: URL.createObjectURL(f), kind: null });
        e.target.value = "";
      }}
    />
  );

  if (step.view === "camera" || step.view === "kind") {
    const src = step.view === "kind" ? step.src : CAMERA_PHOTO;
    return (
      <div className="camera" role="dialog" aria-modal="true" aria-label={step.view === "camera" ? "Camera" : "Help your delivery partner"}>
        <img className="camera__view" src={src} alt="" />
        <div className="camera__top">
          <button
            className="camera__back"
            onClick={() => step.view === "camera" && setStep(step.shot ? { view: "camera", shot: false } : { view: "source" })}
            aria-label={step.view === "camera" && step.shot ? "Retake" : "Back"}
          >
            <img src={img("56d7a91d6771aec8.svg")} alt="" width="18" height="18" />
          </button>
        </div>
        <div className="camera__bottom" />
        {step.view === "camera" && (
          <button
            className="camera__shutter"
            onClick={() => {
              if (step.shot) setStep({ view: "kind", src: CAMERA_PHOTO, kind: null });
              else {
                setFlash(true);
                setStep({ view: "camera", shot: true });
              }
            }}
            aria-label={step.shot ? "Use this photo" : "Take photo"}
          >
            <span>{step.shot && <img src={img("d2d006c1c656c922.svg")} alt="" width="20" height="20" />}</span>
          </button>
        )}
        {flash && <span className="camera__flash" aria-hidden="true" />}

        {step.view === "kind" && (
          <div className="camera__dim" onMouseDown={back}>
            <div className="bs photo-kind" onMouseDown={(e) => e.stopPropagation()}>
              <div className="photo-kind__header">
                <div>
                  <h3>Help your delivery partner</h3>
                  <p>Select the option that best describes your photo</p>
                </div>
                <button className="photo-kind__close" onClick={back} aria-label="Close">
                  <img src={img("92b6d9a7f31c185c.svg")} alt="" width="16" height="16" />
                </button>
              </div>
              <div className="photo-kind__options" role="radiogroup" aria-label="What the photo shows">
                {PHOTO_KINDS.map((k) => {
                  const on = step.kind === k.id;
                  return (
                    <button
                      key={k.id}
                      role="radio"
                      aria-checked={on}
                      className={`photo-kind__option ${on ? "is-on" : ""}`}
                      onClick={() => setStep({ ...step, kind: k.id })}
                    >
                      <span className="photo-kind__icon">
                        <img src={img(on ? k.iconOn : k.icon)} alt="" width="16" height="16" />
                      </span>
                      <span>
                        <strong>{k.title}</strong>
                        <small>{k.body}</small>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="voice__footer voice__footer--tight">
                <button className="voice__save" disabled={!step.kind} onClick={() => step.kind && add(step.src, step.kind)}>
                  Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (step.view === "source") {
    return (
      <BottomSheet title="Add Photo" onClose={back}>
        <button className="photo-src photo-src--divider" onClick={() => setStep({ view: "camera", shot: false })}>
          <span className="photo-src__icon">
            <img src={img("a7ed716385088b0b.svg")} alt="" width="20" height="20" />
          </span>
          Use Camera
        </button>
        <button className="photo-src" onClick={() => fileRef.current?.click()}>
          <span className="photo-src__icon">
            <img src={img("483d01c627a70a52.svg")} alt="" width="20" height="20" />
          </span>
          Photo library
        </button>
        {fileInput}
      </BottomSheet>
    );
  }

  return (
    <div className="bs-backdrop" onMouseDown={onClose}>
      <div className="bs" role="dialog" aria-modal="true" aria-label="Add Door/Building image" onMouseDown={(e) => e.stopPropagation()}>
        <div className="bs__header">
          <h3>Add Door/Building image</h3>
          <button className="bs__close" onClick={onClose} aria-label="Close">
            <img src={img("92b6d9a7f31c185c.svg")} alt="" width="16" height="16" />
          </button>
        </div>
        <div className="photo-list">
          <div className="photo-list__tray">
            {draft.map((p) => (
              <div key={p.id} className="photo-slot">
                <span className={`photo-slot__frame ${p.status === "failed" ? "is-failed" : ""}`}>
                  {p.status !== "failed" && <img className="photo-slot__img" src={p.src} alt={p.kind === "door" ? "Door photo" : "Building photo"} />}
                  {p.status === "uploading" && (
                    <span className="photo-slot__busy" role="status" aria-label="Uploading">
                      <img src={img("02f769b834cd60c6.svg")} alt="" width="16" height="16" />
                    </span>
                  )}
                  {p.status === "failed" && (
                    <button className="photo-slot__retry" onClick={() => retry(p.id)} aria-label="Retry upload">
                      <img src={img("0ac387b87852776b.svg")} alt="" width="20" height="20" />
                    </button>
                  )}
                </span>
                {p.status !== "uploading" && (
                  <button className="photo-slot__remove" onClick={() => remove(p.id)} aria-label="Remove photo">
                    <img src={img("748fc9b7c028f8ed.svg")} alt="" width="12" height="12" />
                  </button>
                )}
              </div>
            ))}
            {Array.from({ length: MAX_PHOTOS - draft.length }, (_, i) => (
              <button key={`add-${i}`} className="photo-add" onClick={() => setStep({ view: "source" })} aria-label="Add a photo">
                <img src={img("01974c97aa882a14.svg")} alt="" width="32" height="32" />
              </button>
            ))}
          </div>
        </div>
        <div className="voice__footer photo-list__footer">
          <button
            className="voice__save"
            disabled={!canSave}
            onClick={() => {
              onSave(draft.filter((p) => p.status === "done"));
              onClose();
            }}
          >
            Add Photos
          </button>
          {error && (
            <span className="photo-toast" role="alert">
              <img src={img("75685992dbedc05f.svg")} alt="" width="20" height="20" />
              Failed to upload photo. Please retry.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function useEscape(onClose: () => void) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
}

/** Heights (px) of the recording level bars, from the design's first bars, repeated. */
const LEVELS = [12.5, 7.8, 14.6, 5.1, 10.4, 13.2, 6.6, 9.1, 15, 8.2, 11.7, 4.6, 12.9];
const LEVEL_SLOTS = 22;

/**
 * Record voice directions, as designed: Record → recording (time, levels, stop) →
 * a recorded note to play back or delete (with a confirm) → Save.
 */
function VoiceSheet({
  initial,
  onClose,
  onSave,
}: {
  initial: Recording | null;
  onClose: () => void;
  onSave: (v: Recording | null) => void;
}) {
  const [mode, setMode] = useState<"idle" | "recording" | "recorded">(initial ? "recorded" : "idle");
  const [seconds, setSeconds] = useState(initial?.seconds ?? 0);
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(0);
  const [confirm, setConfirm] = useState(false);

  // Recording: the clock runs, and stops by itself at the limit.
  useEffect(() => {
    if (mode !== "recording") return;
    const t = setInterval(() => setSeconds((s) => Math.min(s + 1, MAX_VOICE_SECONDS)), 1000);
    return () => clearInterval(t);
  }, [mode]);
  useEffect(() => {
    if (mode === "recording" && seconds >= MAX_VOICE_SECONDS) setMode("recorded");
  }, [mode, seconds]);

  // Playback: runs through the note, then rewinds.
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setPlayed((p) => p + 1), 1000);
    return () => clearInterval(t);
  }, [playing]);
  useEffect(() => {
    if (playing && played >= seconds) {
      setPlaying(false);
      setPlayed(0);
    }
  }, [playing, played, seconds]);

  useEscape(onClose);

  const stop = () => setMode(seconds > 0 ? "recorded" : "idle");
  const remove = () => {
    setPlaying(false);
    setPlayed(0);
    setSeconds(0);
    setMode("idle");
    setConfirm(false);
    if (initial) onSave(null);
  };

  const filled = Math.min(LEVEL_SLOTS, Math.ceil((seconds / MAX_VOICE_SECONDS) * LEVEL_SLOTS));
  const progress = seconds ? Math.min(1, played / seconds) : 0;

  return (
    <div className="bs-backdrop" onMouseDown={onClose}>
      <div className="bs" role="dialog" aria-modal="true" aria-label="Record voice directions" onMouseDown={(e) => e.stopPropagation()}>
        {confirm ? (
          <div className="confirm">
            <div className="confirm__body">
              <span className="confirm__icon">
                <img src={img("ed939635e8a26b44.svg")} alt="" width="32" height="32" />
              </span>
              <h3>Delete voice directions</h3>
              <p>Are you sure you want to delete the voice directions?</p>
            </div>
            <div className="voice__footer voice__footer--stack">
              <button className="voice__save" onClick={remove}>
                Yes
              </button>
              <button className="voice__no" onClick={() => setConfirm(false)}>
                No
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="bs__header">
              <h3>Record voice directions</h3>
              <button className="bs__close" onClick={onClose} aria-label="Close">
                <img src={img("92b6d9a7f31c185c.svg")} alt="" width="16" height="16" />
              </button>
            </div>

            <div className="voice">
              {mode === "idle" && (
                <button className="voice-pill voice-pill--start" onClick={() => setMode("recording")}>
                  <img src={img("fee73468af0c1098.svg")} alt="" width="16" height="16" />
                  Record
                </button>
              )}

              {mode === "recording" && (
                <div className="voice-pill" aria-live="polite">
                  <span className="voice-pill__time">{formatTime(seconds)}</span>
                  <span className="voice-levels" aria-hidden="true">
                    {Array.from({ length: LEVEL_SLOTS }, (_, i) => (
                      <span
                        key={i}
                        className={i < filled ? "voice-levels__bar" : "voice-levels__dot"}
                        style={i < filled ? { height: LEVELS[i % LEVELS.length] } : undefined}
                      />
                    ))}
                  </span>
                  <button className="voice-pill__icon" onClick={stop} aria-label="Stop recording">
                    <img src={img("dfa31715375b53bb.svg")} alt="" width="24" height="24" />
                  </button>
                </div>
              )}

              {mode === "recorded" && (
                <div className="voice-pill">
                  <button
                    className="voice-pill__icon"
                    onClick={() => setPlaying(!playing)}
                    aria-label={playing ? "Pause" : "Play voice directions"}
                  >
                    {playing ? (
                      <img src={img("357c6ad8b8effdd6.svg")} alt="" width="14.5" height="17.5" />
                    ) : (
                      <img src={img("6cbce0677f014650.svg")} alt="" width="24" height="24" />
                    )}
                  </button>
                  <span className={`voice-pill__time ${playing ? "is-playing" : ""}`}>{formatTime(playing ? played : seconds)}</span>
                  <span className="voice-track" aria-hidden="true">
                    <span className="voice-track__fill" style={{ width: `${progress * 100}%` }} />
                    <img className="voice-track__dot" src={img("0b1fa0b7d3d1e5e0.svg")} alt="" width="12" height="12" style={{ left: `${progress * 100}%` }} />
                  </span>
                  <button className="voice-pill__icon" onClick={() => setConfirm(true)} aria-label="Delete voice directions">
                    <img src={img("f7477d06dd461b59.svg")} alt="" width="20" height="20" />
                  </button>
                </div>
              )}

              {mode !== "recorded" && (
                <p className="voice__help">
                  Share quick details to locate your doorstep (e.g., landmarks, building color, or gate rules). Max {MAX_VOICE_SECONDS}s.
                </p>
              )}
            </div>

            <div className="voice__footer">
              <button
                className="voice__save"
                disabled={mode !== "recorded"}
                onClick={() => {
                  onSave({ seconds });
                  onClose();
                }}
              >
                Save
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- help + more bottom sheets */

function BottomSheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEscape(onClose);
  return (
    <div className="bs-backdrop" onMouseDown={onClose}>
      <div className="bs" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.stopPropagation()}>
        <div className="bs__header">
          <h3>{title}</h3>
          <button className="bs__close" onClick={onClose} aria-label="Close">
            <img src={img("92b6d9a7f31c185c.svg")} alt="" width="16" height="16" />
          </button>
        </div>
        <div className="bs__body">{children}</div>
      </div>
    </div>
  );
}

function HelpSheet({ onClose, toast }: { onClose: () => void; toast: (m: string) => void }) {
  return (
    <BottomSheet title="Get Help" onClose={onClose}>
      <a className="help-row help-row--divider" href="tel:+918069856101">
        <span className="help-row__label">
          Call Us <span className="help-row__phone">(+91 8069856101 )</span>
        </span>
        <span className="help-row__icon">
          <img src={img("919678e331871ff1.svg")} alt="" width="20" height="20" />
        </span>
      </a>
      <button
        className="help-row"
        onClick={() => {
          onClose();
          toast("Connecting you to a support agent…");
        }}
      >
        <span className="help-row__label">Chat With us</span>
        <span className="help-row__icon">
          <img src={img("4466c11122c25647.svg")} alt="" width="20" height="20" />
        </span>
      </button>
    </BottomSheet>
  );
}

function MoreSheet({ beforePickup, onClose, toast }: { beforePickup: boolean; onClose: () => void; toast: (m: string) => void }) {
  const share = async () => {
    onClose();
    const data = { title: "Delhivery shipment", text: "Track AWB #2974923478831", url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        toast("Tracking link copied");
      }
    } catch {
      /* share dismissed */
    }
  };

  const actions = [
    ...(beforePickup ? [{ icon: "311c011687350c21.svg", label: "Reschedule Pickup", run: () => toast("Reschedule pickup flow opens here") }] : []),
    { icon: "1a1577163d987290.svg", label: "Download Order Slip", run: () => toast("Order slip downloaded") },
    { icon: "d9997a9aa518a8a6.svg", label: "Share", run: share },
    ...(beforePickup ? [{ icon: "14e9606d7563a0d0.svg", label: "Cancel Order", run: () => toast("Cancel order flow opens here") }] : []),
  ];

  return (
    <BottomSheet title="Additional Actions" onClose={onClose}>
      <div className="more-list">
        {actions.map((a) => (
          <button
            key={a.label}
            className="more-row"
            onClick={() => {
              if (a.label !== "Share") onClose();
              a.run();
            }}
          >
            <span className="more-row__icon">
              <img src={img(a.icon)} alt="" width="16" height="16" />
            </span>
            {a.label}
          </button>
        ))}
      </div>
    </BottomSheet>
  );
}

/* ---------------------------------------------------------------- app */

function StateSwitcher({ index, onChange }: { index: number; onChange: (i: number) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <aside className={`switcher ${open ? "is-open" : ""}`} aria-label="Prototype journey state">
      <button className="switcher__toggle" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="switcher__count">
          {index + 1}/{states.length}
        </span>
        {states[index].label}
      </button>
      <div className="switcher__panel">
        {states.map((s, i) => (
          <div key={s.id} className="switcher__group">
            {(i === 0 || states[i - 1].group !== s.group) && <p className="switcher__heading">{s.group}</p>}
          <button
            className={`switcher__item ${i === index ? "is-active" : ""}`}
            onClick={() => {
              onChange(i);
              setOpen(false);
            }}
          >
            <span className="switcher__num">{i + 1}</span>
            {s.label}
          </button>
          </div>
        ))}
        <div className="switcher__nav">
          <button onClick={() => onChange(Math.max(0, index - 1))} disabled={index === 0}>
            Previous
          </button>
          <button onClick={() => onChange(Math.min(states.length - 1, index + 1))} disabled={index === states.length - 1}>
            Next
          </button>
        </div>
      </div>
    </aside>
  );
}

const SHEET_ORDER: SheetMode[] = ["compact", "default", "expanded"];

/** Delay banner height: design's 155px + the 24px extra status-bar space. */
const BANNER_H = 179;
const MAP_BODY_H = 309;

// Raindrop positions from the design (one 401px-wide row; tiled to fill wider screens).
const RAIN_BIG: [number, number][] = [
  [230.27, 19.68], [215.19, 16.52], [348.99, 13.94], [382.56, 10.82], [318.58, 9.22], [179.64, 11.27],
  [208.46, 5.62], [0, 24.35], [77.74, 6.13], [115.82, 20.03], [28.85, 17.45],
];
const RAIN_SMALL: [number, number][] = [
  [264.6, 18.53], [279.52, 0], [163.22, 25.22], [330.47, 20.58], [367.16, 19.03], [377.31, 3.41], [25.2, 15.12],
  [183.8, 25.73], [136.46, 25.73], [168.37, 11.32], [116.39, 11.84], [90.66, 20.07], [56.18, 20.59], [296.22, 12.45],
];

function RainRow({ alt }: { alt?: boolean }) {
  return (
    <div className="rain__row">
      {RAIN_BIG.map(([x, y], i) => (
        <img key={`b${i}`} className="rain__drop rain__drop--big" src={img(alt && i === 5 ? "ac4c5bfa75dcae46.svg" : "b99a020ea900bc42.svg")} alt="" width="16.11" height="16.11" style={{ left: x - 0.42, top: y - 0.42 }} />
      ))}
      {RAIN_SMALL.map(([x, y], i) => (
        <img key={`s${i}`} className="rain__drop rain__drop--small" src={img(!alt && i === 7 ? "8ad86c633b1cce82.svg" : "c8402517f2735c43.svg")} alt="" width="9.24" height="9.24" style={{ left: x - 0.42, top: y - 0.42 }} />
      ))}
    </div>
  );
}

function DelayBanner({ delay }: { delay: DelayInfo }) {
  const rain = delay.tone === "rain";
  return (
    <div className={`delay-banner delay-banner--${delay.tone}`} role="status">
      {rain && (
        <div className="rain" aria-hidden="true">
          {[0, 401].map((offset) => (
            <div key={offset} className="rain__tile" style={{ left: offset - 21.01 }}>
              <RainRow />
              <RainRow alt />
            </div>
          ))}
        </div>
      )}
      <div className="delay-banner__msg">
        <p className="delay-banner__title">
          <span className="delay-banner__icon">
            <img src={img(rain ? "34db588fb9bfab4a.svg" : "91b7ea1f70b07131.svg")} alt="" width="13.33" height="13.33" />
          </span>
          {delay.title}
        </p>
        <p className="delay-banner__text">{delay.message}</p>
      </div>
    </div>
  );
}

/** Fixed status bar + navigation row; turns solid once page content scrolls beneath it. */
function TopBar({ solid, dark, onBack, onHelp, onMore }: { solid: boolean; dark?: boolean; onBack: () => void; onHelp: () => void; onMore: () => void }) {
  return (
    <div className={`top-bar ${solid ? "is-solid" : ""} ${dark ? "is-dark" : ""}`}>
      <StatusBar />
      <header className="map-header">
        <button className="round-btn" aria-label="Go back" onClick={onBack}>
          <img src={img("91f4f5f0694403ba.svg")} alt="" width="18" height="18" />
        </button>
        <div className="map-header__right">
          <button className="help-btn" onClick={onHelp}>
            <img src={img("4a57f03ca3a7ae55.svg")} alt="" width="16" height="16" />
            Help
          </button>
          <button className="round-btn" aria-label="More options" onClick={onMore}>
            <img src={img("29b17df6a1b34503.svg")} alt="" width="18" height="18" />
          </button>
        </div>
      </header>
    </div>
  );
}

/**
 * Embedded in the portfolio (?embed=1): the page beside the phone lists the
 * journey states and drives this one, so the in-app switcher is hidden. The
 * page sends { type: "tracking:go", index }; the app answers with
 * "tracking:ready" once and "tracking:state" whenever the state changes.
 * Same origin only.
 */
const EMBEDDED = new URLSearchParams(window.location.search).has("embed");

export default function App() {
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState<"tracking" | "details">("tracking");
  const [mode, setMode] = useState<SheetMode>("default");
  const [overlay, setOverlay] = useState<"help" | "more" | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [liveH, setLiveH] = useState<number | null>(null);
  const drag = useRef<{ y: number; dy: number; onGrab: boolean; startH: number } | null>(null);
  const state = states[index];
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [scrolling, setScrolling] = useState(false);
  const scrollIdle = useRef<number | undefined>(undefined);
  const programmatic = useRef(false);
  const [vh, setVh] = useState(() => window.innerHeight);

  useEffect(() => {
    const onResize = () => setVh(window.innerHeight);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // With a delay banner the map sits below it; the sheet never covers the banner.
  const bannerH = state.delay ? BANNER_H : 0;
  const defaultH = bannerH ? bannerH + MAP_BODY_H : MAP_DEFAULT_H;
  const minH = bannerH ? bannerH + 28 : MAP_MIN_H;
  const snaps: Record<SheetMode, number> = {
    compact: bannerH ? minH : MAP_COMPACT_H,
    default: defaultH,
    expanded: Math.max(clamp(vh - 227, 420, 900), defaultH + 80),
  };
  // Scrolling the sheet first lifts it while the map shrinks to its minimum, then scrolls content inside the sheet.
  const baseH = liveH ?? snaps[mode];
  const minVisible = Math.min(baseH, minH);
  const spacer = baseH - minVisible;
  const mapH = baseH - Math.min(scrollTop, spacer);
  const instant = liveH != null || scrolling;

  const resetScroll = (smooth = false) => {
    const el = scrollerRef.current;
    if (!el || el.scrollTop === 0) return;
    if (smooth) {
      el.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    programmatic.current = true;
    el.scrollTop = 0;
    setScrollTop(0);
  };

  const onSheetScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    setScrollTop(el.scrollTop);
    if (programmatic.current) {
      programmatic.current = false;
      return;
    }
    setScrolling(true);
    window.clearTimeout(scrollIdle.current);
    scrollIdle.current = window.setTimeout(() => setScrolling(false), 140);
  };

  // Changing map size (button, back, snap) starts the sheet from its top again.
  useEffect(() => {
    resetScroll();
  }, [mode]);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(null), 2400);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const go = (i: number) => {
    setIndex(i);
    setTab("tracking");
    setMode("default");
    resetScroll();
  };

  useEffect(() => {
    if (!EMBEDDED) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      const d = e.data as { type?: string; index?: unknown } | null;
      if (d?.type === "tracking:go" && typeof d.index === "number" && d.index >= 0 && d.index < states.length) go(d.index);
    };
    window.addEventListener("message", onMessage);
    window.parent.postMessage({ type: "tracking:ready" }, window.location.origin);
    return () => window.removeEventListener("message", onMessage);
    // go only calls setters and refs, so the first one stays valid
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (EMBEDDED) window.parent.postMessage({ type: "tracking:state", index }, window.location.origin);
  }, [index]);

  // Sheet drag resizes the map live (the whole page follows), then snaps to compact / default / expanded.
  const tapGrab = () => setMode((m) => (m === "default" ? "expanded" : "default"));
  const snapHeights = () => snaps;

  const onSheetDown = (e: ReactPointerEvent) => {
    const t = e.target as HTMLElement;
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      /* pointer already released */
    }
    // Start from what's on screen (the map may be shrunk by scrolling), then drag from the sheet's top.
    const startH = mapH;
    resetScroll();
    drag.current = { y: e.clientY, dy: 0, onGrab: !!t.closest(".sheet-grab"), startH };
  };
  const onSheetMove = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    d.dy = e.clientY - d.y;
    if (liveH == null && Math.abs(d.dy) < 4) return;
    const snaps = snapHeights();
    setLiveH(clamp(d.startH + d.dy, snaps.compact, snaps.expanded));
  };
  const onSheetUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    if (liveH == null) {
      if (d.onGrab) tapGrab();
      return;
    }
    const snaps = snapHeights();
    const h = clamp(d.startH + d.dy, snaps.compact, snaps.expanded);
    let target = SHEET_ORDER.reduce((best, m) => (Math.abs(snaps[m] - h) < Math.abs(snaps[best] - h) ? m : best), mode);
    // A deliberate flick always moves at least one step in the drag direction.
    if (target === mode && Math.abs(d.dy) > 36) target = SHEET_ORDER[clamp(SHEET_ORDER.indexOf(mode) + (d.dy > 0 ? 1 : -1), 0, 2)];
    setLiveH(null);
    setMode(target);
  };

  return (
    <div className="page">
      <TopBar
        solid={false}
        dark={state.delay?.tone === "rain"}
        onBack={() => {
          if (mode !== "default") setMode("default");
          else resetScroll(true);
        }}
        onHelp={() => setOverlay("help")}
        onMore={() => setOverlay("more")}
      />
      <main className={`screen ${instant ? "is-instant" : ""}`}>
        <div className="map-stage">
          {state.delay && <DelayBanner delay={state.delay} />}
          <MapView
            state={state}
            mode={mode}
            setMode={setMode}
            height={mapH - bannerH}
            instant={instant}
            collapse={baseH - mapH}
            collapseMax={spacer}
            topOffset={bannerH ? 0 : STATUS_EXTRA}
          />
        </div>

        <div ref={scrollerRef} className="sheet-scroll" style={{ top: minVisible - 28 }} onScroll={onSheetScroll}>
          <div className="sheet-spacer" style={{ height: spacer }} />
          <div className="sheet-panel">
            <div
              className={`sheet-grab ${liveH != null ? "is-dragging" : ""}`}
              role="button"
              tabIndex={0}
              aria-label={mode === "default" ? "Expand map" : "Restore map"}
              onPointerDown={onSheetDown}
              onPointerMove={onSheetMove}
              onPointerUp={onSheetUp}
              onPointerCancel={onSheetUp}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  tapGrab();
                }
              }}
            >
              <img src={img("6ca18bdc0227fbfe.svg")} alt="" width="60" height="4" />
            </div>

            <div className="map-info">
              <SummaryCard type={state.card} />
              {state.hold && <MismatchCard hold={state.hold} toast={setToastMsg} />}
            </div>

            <section className="panel">
              <div className="tabs-wrap">
                <div className="tabs" role="tablist">
                  <span className={`tabs__pill ${tab === "details" ? "is-right" : ""}`} />
                  <button role="tab" aria-selected={tab === "tracking"} className={tab === "tracking" ? "is-active" : ""} onClick={() => setTab("tracking")}>
                    Tracking
                  </button>
                  <button role="tab" aria-selected={tab === "details"} className={tab === "details" ? "is-active" : ""} onClick={() => setTab("details")}>
                    Order Details
                  </button>
                </div>
              </div>
              <div key={`${state.id}-${tab}`} className="panel__body">
                {tab === "tracking" ? <Timeline steps={state.steps} /> : <OrderDetails deliveryBy={state.deliveryBy} toast={setToastMsg} />}
              </div>
            </section>

            {state.delivered ? (
              <>
                <section className="invoice">
                  <button className="invoice__btn" onClick={() => setToastMsg("Invoice downloaded")}>
                    <img src={img("67f10b68da4447d2.svg")} alt="" width="16" height="16" />
                    Download Invoice
                  </button>
                </section>
                <section className="cta">
                  <button className="btn btn--dark btn--lg" onClick={() => go(0)}>
                    Book Again
                  </button>
                </section>
              </>
            ) : (
              <DeliveryInstructions key={state.id} />
            )}
          </div>
        </div>
      </main>

      {!EMBEDDED && <StateSwitcher index={index} onChange={go} />}

      <div className="gesture-bar" aria-hidden="true">
        <span className="gesture-bar__pill" />
      </div>

      {overlay === "help" && <HelpSheet onClose={() => setOverlay(null)} toast={setToastMsg} />}
      {overlay === "more" && <MoreSheet beforePickup={!!state.beforePickup} onClose={() => setOverlay(null)} toast={setToastMsg} />}

      {toastMsg && (
        <div className="toast" role="status">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
