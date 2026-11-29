# SMS Portal

A lightweight, responsive front-end web application for managing message templates, contact groups, and sending simulated SMS messages. All data is stored locally in the browser using `localStorage`.

## Features

- **Message Libraries:** Create custom libraries and store reusable SMS templates under them.
- **Contact Groups:** Organize contacts (name, 10-digit mobile number, and email) into groups.
- **Quick Auto-Fill:** Click any saved message or contact on the Home page to automatically populate the **Send SMS** form.
- **Form Validation:** Validates required fields, 10-digit mobile numbers, and email formatting before submission.
- **Responsive Design:** Adapts cleanly across desktop, tablet, and mobile screens.

## Project Structure

- `index.html` – Page structure and navigation sections (Home, Add Library, Add Group, Add Message, Add Contact).
- `style.css` – Layout styling, form elements, and responsive media queries.
- `script.js` – Section switching, `localStorage` persistence, form validation, and interactive list rendering.

## Getting Started

1. Download or clone the project files into the same folder.
2. Open `index.html` in any modern web browser.
3. Use the navigation bar to add libraries, groups, messages, and contacts, then send an SMS from the Home page.

> **Note:** SMS sending is simulated using a browser alert, and all saved data persists locally in your browser's `localStorage`.
```[cite: 1, 2, 3]
