🚀 Sales Representative Profile Widgets (React & Tailwind CSS)

This project is a high-fidelity, component-based implementation of a complex profile UI design, replicating the visual and functional requirements for a sales representative's internal profile widgets. It is built using React and styled exclusively with Tailwind CSS.

The application demonstrates strong skills in state management, responsive design, and precise UI replication.

🔗 Live Demo and Repository

Item

Link

Live Site (Netlify)

https://saleskampa.netlify.app/

GitHub Repository

[INSERT YOUR GITHUB REPOSITORY LINK HERE]

✨ Key Technical Achievements

The project successfully implements all the intricate features required by the original design:

1. Pixel-Perfect UI Replication

Dark Theme Fidelity: Implemented the exact dark color palette (#1E1E1E background, #252A30 and #1E2227 widget backgrounds) with specific rounded corners and subtle shadow effects.

Responsive Layout: The content area is correctly placed on the right half of the screen on desktop and vertically centered within the viewport.

2. About Me Widget (Tabs.jsx)

Interactive Tabs: Features a functional three-tab system ("About Me," "Experiences," "Recommended") using React state for seamless content switching.

Custom Scrollbar: Integrated specific CSS rules (in index.css) to create a thin, dark, custom scrollbar for the content overflow, matching the design aesthetic.

Styling Details: Tab buttons use conditional styling to display the required gradient/shadow when active.

3. Gallery Widget (GalleryWidget.jsx)

Split-Click Handler (Advanced): Implements a dual-purpose "ADD IMAGE" button:

The + icon simulates opening a file picker.

The ADD IMAGE text adds a new placeholder image to the gallery, correctly pushing the user to the newly added image's page.

Pagination: Functional Next and Previous buttons allow users to browse images in chunks of three, with disabled states handled correctly.

Image Integrity: All image elements enforce a strict square aspect ratio (aspect-square).

🛠️ Technology Stack

Technology

Role

React

Component-based architecture and state management.

Tailwind CSS

Utility-first styling for high-speed, responsive, and aesthetic design implementation.

Lucide React

Lightweight vector icon library for UI elements.

Netlify

CI/CD (Continuous Integration/Continuous Deployment) for automatic hosting.

⚙️ Local Development Setup

To run this project on your local machine:

Clone the Repository:

git clone [YOUR_GITHUB_REPO_URL]
cd salesforce-profile-app


Install Dependencies:

npm install
# or
yarn install


Start Development Server:

npm run dev


The application will be available at http://localhost:5173 (or the port specified in your terminal).
