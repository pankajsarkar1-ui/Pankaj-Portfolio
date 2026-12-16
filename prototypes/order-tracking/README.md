# Shipment Tracking — Interactive Prototype

A high-fidelity, mobile-first prototype of a shipment tracking page. It follows a single parcel from the moment the order is placed to the doorstep, including the moments when things don't go to plan: weather, operational issues and network congestion.

Built in Figma Make as a working React app, so every state, gesture and sheet is interactive rather than a series of static screens.

---

## At a glance

| | |
| --- | --- |
| **Platform** | Mobile web (designed at 360px, scales up to a 440px column) |
| **Journey states** | 11 in total: 6 normal stages + 5 delay cases |
| **Core surfaces** | Live map, shipment summary card, tracking timeline, order details |
| **Supporting flows** | Delivery instructions, address and phone updates, Help, Additional Actions |
| **Built with** | React 19, TypeScript, Vite, Tailwind CSS v4 |

---

## The problem

Tracking pages usually answer one question, "where is my parcel?", and then go quiet when something goes wrong. Customers end up calling support to find out why a date has slipped.

This prototype explores a tracking experience that:

- shows **where** the shipment is on a map that changes with each stage of the journey;
- says **when** it will arrive in plain language ("Picking up Today", "Arriving Today", "2 Days Left");
- explains **why** when there's a delay, before the customer has to ask;
- keeps **actions** close by: call the executive, add delivery instructions, update the address, get help.

---

## Page anatomy

1. **Map**: the hero of the page. It shows the route, hubs, the pickup and drop points, and a live marker for the truck or executive, each with a short callout.
2. **Bottom sheet**: sits over the map and holds the rest of the page. Scrolling it up shrinks the map before the content inside starts to scroll.
3. **Summary card**: the expected date and status, sender, contents and AWB number.
4. **Tracking / Order Details tabs**: a step-by-step timeline, plus a full order breakdown.
5. **Fixed top bar**: back, Help and More actions, which stay put while the page moves underneath.

---

## Journey states — normal flow

| # | State | Map | Summary card | Timeline highlight |
| --- | --- | --- | --- | --- |
| 1 | **Order placed** | Full route with upcoming hubs and expected dates | Expected Pickup Date: 24 Oct | "Our executive will pick up the order by 4:00PM, Today" |
| 2 | **Out for pickup** | Close-up map with the executive's live position and ETA (24 mins, 9.5 KM away) | Picking up Today | Executive Ramesh is on his way, with a **Call Executive** button |
| 3 | **In transit** | Truck between hubs, completed hubs marked green | Expected Delivery Date: 28 Oct · 2 Days Left | Arrived at / left the Nanded facility, 216 KM to go, next stop Adilabad |
| 4 | **At nearby facility** | Warehouse marker near the destination | Expected Delivery Date: 28 Oct | "Order will be out for delivery soon" |
| 5 | **Out for delivery** | Executive's position on the route (21 deliveries on the route) | Arriving Today | Executive Suresh is on his way, by 4:00PM today |
| 6 | **Delivered** | Final route | Order Delivered · 2 days early delivery (green celebratory card) | All steps complete |

---

## Journey states — delay cases

Delays are first-class states, not error messages. Each one adds an **alert banner** above the map, highlights the problem **on the map**, revises the **expected date**, and adds a **Call Us** shortcut to the summary card.

| # | Case | Banner | On the map | Card | Timeline |
| --- | --- | --- | --- | --- | --- |
| 7 | **Pickup delayed: heavy rain** | Dark blue rain banner with falling-rain artwork: "Delay Alert: Heavy Rain" | Pickup point turns amber with a "Delay due to rain" callout | Expected Pickup Date: 25 – 26 Oct · Call Us | "Pick Up Delayed" step in amber |
| 8 | **Transit delayed: heavy rain** | Rain banner: delay in transit | Truck gets an amber warning badge and a "Heavy rain near Nanded" callout | Expected Delivery Date: 30 Oct – 1 Nov · Call Us | Progress bar turns from green to amber; next stop expected 25 – 26 Oct |
| 9 | **Delivery delayed: heavy rain** | Rain banner | Executive marker shows "Delay due to rain" | Expected Delivery Date: 30 Oct – 1 Nov · Call Us | "Delay in Delivery": *Our executive couldn't reach you due to heavy rain in Nanded. We'll attempt delivery tomorrow between 2:00 and 5:00 PM.* |
| 10 | **Operation issue** | Warm orange banner: "Delay Alert: Operation Issue" | Truck badge with an "Operation Error" callout | Revised date · Call Us | Progress bar turns from green to amber |
| 11 | **Network congestion** | Orange banner: "Delay alert: Transit Delay" | Truck badge with an amber callout | Revised date · Call Us | Progress bar turns from green to amber |

**Design principles for delays**

- **Name the cause.** "Heavy rain in Nanded" builds more trust than "Delayed".
- **Give a new date range, not a vague promise.** "30 Oct – 1 Nov" replaces the original date.
- **Use one colour for delay.** Amber marks the delay everywhere: map callouts, truck badge, timeline title and the progress bar.
- **Match the banner to the cause.** Cool blue with rain artwork for weather, warm orange for operational and network issues.
- **Offer an action.** Call Us sits right beside the revised date.

---

## Interactions

### Map
- **Tap** the map at its resting size to expand it. The camera zooms onto the shipment's current position.
- **Pinch, scroll-wheel zoom and drag to pan** in the expanded view.
- **Tap a marker** to show or hide its callout. Long pickup names truncate and reveal the full name for 3 seconds when tapped.
- An **expand control** sits just above the sheet and fades away while scrolling.

### Bottom sheet
- **Drag** the handle to snap between three sizes: compact, default and expanded. A quick flick always moves one step.
- **Scroll** the sheet. The map shrinks to a slim strip first (a soft blur fades in as it rises), then the content scrolls inside the sheet.
- With a delay banner, the banner stays pinned and the sheet never covers it.

### Summary card
- On delay states, the product name truncates with **more** and expands with **less**.
- **Call Executive** (pickup) and **Call Us** (delays) open the phone dialler.

### Order Details
- Pickup and drop addresses with HOME / WORK tags and masked phone numbers.
- **Update delivery address** and **Add / Change secondary number** in bottom sheets, with confirmation toasts.
- Shipping details (weight, Surface delivery, delivery-by date) and payment details (amount, mode, invoice download).
- **Add Delivery Instructions** (marked NEW): attach a door or building photo and record voice directions of up to 30 seconds.

### Help and More
- **Get Help:** Call Us or Chat With Us.
- **Additional Actions:** Download Order Slip and Share (copies the tracking link). Before pickup, it also offers **Reschedule Pickup** and **Cancel Order**.

---

## Visual language

- **Typeface:** IBM Plex Sans (Regular, Medium, SemiBold, Bold, Italic).
- **Status colours:**
  - Green `#059669`: progress and completion
  - Amber `#D97706` / `#F59E0B`: delays
  - Ink `#3D445C`: primary text
  - Muted `#A3AAC2`: upcoming steps
- **Rain banner:** gradient `#5A70A4` → `#0D2046`, with white status-bar text for contrast.
- **Operations banner:** gradient `#FFB984` → `#FFF5D1`.
- **Motion:** callouts fade in, the timeline progress fills on load, the map resizes smoothly, and the sheet snaps between sizes. Live drags and scrolls follow the finger with no lag.

---

## Exploring the prototype

A small **Journey state** switcher (bottom of the screen) lets you jump between all 11 states. They're grouped as **Happy flow** and **Delays**, with Previous / Next buttons to step through the story in order.

Suggested walkthrough:

1. Step through states 1 → 6 to see the normal journey.
2. Open **Order Details** and add delivery instructions.
3. Jump to states 7 → 11 to compare how each delay is communicated.
4. Expand the map and tap the amber callouts.

---

*Prototype data (names, addresses, dates and AWB numbers) is illustrative.*
