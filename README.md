# Pomodoro Timer Chrome Extension
A productivity-focused Google Chrome Extension built with HTML, CSS, and JavaScript that implements the Pomodoro Technique to help users manage time effectively through structured work and break sessions.

## Overview
The extension automates Pomodoro sessions by cycling between focused work periods, short breaks, and long breaks. It provides real-time notifications, visual feedback, and persistent background execution to ensure users stay productive without constantly monitoring the timer.

## Features
- Automated Pomodoro workflow
  - Work sessions
  - Short breaks
  - Long breaks

- Dynamic visual feedback
  - Unique background colors for each session state
  - Clear indication of current timer mode

- Chrome Notifications API
  - Real-time desktop notifications
  - Alerts users when sessions begin or end

- Chrome Alarms API
  - Reliable timer scheduling
  - Continues functioning regardless of active browser tab

- SweetAlert Integration
  - Session start confirmation
  - Session stop confirmation
  - Prevention of accidental interruptions

- Background Service Worker
  - Persistent timer management
  - Seamless operation across browsing activities

## Technologies Used
- HTML5
- CSS3
- JavaScript (ES6+)
- Chrome Extensions API
- Chrome Notifications API
- Chrome Alarms API
- Service Workers
- SweetAlert2

## Installation
1. Clone or download this repository.
2. Open Google Chrome.
3. Navigate to:

   ```
   chrome://extensions
   ```

4. Enable **Developer Mode**.
5. Click **Load Unpacked**.
6. Select the project folder.
The extension will be added to Chrome and ready to use.

## How It Works
1. Start a Pomodoro session.
2. The timer counts down the focused work interval.
3. A desktop notification is displayed when the session ends.
4. The extension automatically transitions to a break session.
5. After completing the required number of work sessions, a long break is triggered.
6. The process repeats until stopped by the user.

## Future Improvements
- Customizable session durations
- Productivity statistics dashboard
- Daily and weekly tracking
- Dark mode support
- Sound alerts and custom notification tones
- Sync settings across devices

## Author
Favour Ovbude
