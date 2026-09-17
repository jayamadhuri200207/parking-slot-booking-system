# 🚗 Parking Slot Booking System

A simple, front-end-only web app that lets users pick and book a parking slot with a single click. Built with plain HTML, CSS, and JavaScript — no frameworks, no backend.

## Demo

Open `index.html` in any browser to try it out.

## Features

- 🅿️ 8 parking slots (P1–P8) displayed in a responsive grid
- ✅ Click a slot to book it instantly
- 🔴 Booked slots turn red and become unselectable
- ⚠️ Clicking an already-booked slot shows an alert
- 💬 A confirmation message displays which slot was booked
- 📱 Responsive layout (2 columns on smaller screens)

## Tech Stack

- **HTML5** — structure (`index.html`)
- **CSS3** — styling and responsive grid layout (`style.css`)
- **JavaScript (Vanilla)** — booking logic (`script.js`)

## Project Structure

```
parking-slot-booking-system/
├── index.html   # Main page with the slot grid
├── style.css    # Styling for layout, slots, and states
└── script.js    # Booking logic (bookSlot function)
```

## How It Works

Each slot is a clickable `<div>`. When clicked, `bookSlot()` checks whether the slot already has the `booked` class:

- If it's already booked, an alert warns the user.
- Otherwise, the `booked` class is added (turning the slot red) and a confirmation message is shown below the grid.

## Getting Started

No installation or build step required.

1. Clone the repository
   ```bash
   git clone https://github.com/jayamadhuri200207/parking-slot-booking-system.git
   ```
2. Navigate into the project folder
   ```bash
   cd parking-slot-booking-system
   ```
3. Open `index.html` in your browser (double-click it, or use a tool like VS Code's Live Server extension).

## Future Scope

- 🔄 Persist bookings using `localStorage` so they survive a page refresh
- ⏱️ Add time-slot-based booking instead of a single fixed state
- ❌ Add a way to cancel/release a booked slot
- 🔐 User login and booking history
- 🗄️ Backend integration for multi-user, real-time slot availability

## License

No license specified yet — feel free to add one (e.g., MIT) if you plan to share or accept contributions.
