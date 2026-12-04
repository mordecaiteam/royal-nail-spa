# Project structure
Use React, Tailwind CSS, Lucide for interface icons, and Simple Icons or supplied assets for brand logos. Use React Router (react-router-dom) for navigation.
Organize source files into assets/ for images, video, and logos, pages/ for routes, and components/ for reusable sections such as the navbar, hero, and footer. Add subfolders as needed.

# Design structure
Use two or three main colors and a consistent font family. Use two or three primary text sizes, plus a smaller, legible size for secondary text such as footer legal links.
Give each major content section a descriptive heading, such as About Us. Use bold where it supports hierarchy. Use italics only when explicitly requested.
Use short hyphens in place of em dashes. Avoid emojis and blinking dot badges. If a suitable icon is unavailable, use a clear text label. Ask for direction if needed.
Use solid backgrounds by default. Add gradients only when requested. Remove excess padding while preserving readable spacing and comfortable touch targets.

# Animation
On initial load, fade in the hero once it is visible. Below-the-fold sections animate the first time they enter the viewport.
Respect reduced-motion preferences. Keep content available when motion is disabled.

# Asset optimization
Optimize new photos as WebP and new videos as WebM. Size each asset for its intended display and balance visual quality with bandwidth.
Let the browser buffer video for progressive playback. Give hero videos a poster or image fallback.

# Navbar
Include the supplied business logo and keep the navbar sticky.
Use a hamburger control on mobile. Open the menu as an overlay without shifting page content.
Close it after navigation or when the visitor presses Escape.

# Button behavior
Open internal navigation in the same tab. Open external CTAs such as maps, reviews, and financing in a new tab.
Use native behavior for calls, email, forms, and dialogs.

# Footer
Show the business logo and name together. On mobile, use two columns below the brand row: Quick Links on the left and Visit Us or Contact Info on the right.
Stack navigation links in the left column and place relevant contact or location details in the right. Include small, legible Privacy Policy and Terms of Service links.

# Google Maps embed
Embed Google Maps at the business address and provide direct Google Maps and Apple Maps buttons so directions remain available if the embed fails.
Use a Google Maps or Apple Maps chooser for generic Get Directions buttons.

# Gallery and slideshow
Advance every two seconds. Fade between slides, including when looping from the last image to the first.
Include navigation dots. Omit play/pause controls and previous/next arrows. Keep autoplay running on hover and respect reduced-motion preferences.

# Reviews
Use a continuous left-to-right carousel. Keep it moving on hover and omit play/stop controls. Show a static layout when reduced motion is preferred.
Use verified customer reviews. Show each reviewer’s display name, review text or an excerpt,gold stars for verified ratings, and the original source.
Add a Leave a Review button that opens the business’s Google review destination in a new tab.
