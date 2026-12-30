# Fardeen Usman | Full-stack portfolio

Run python3 -m http.server 8000 inside this folder, then visit http://localhost:8000/.
No build, libraries, credentials or database. The 404 page uses /portfolio/ paths for GitHub Pages.

## Files
- index.html contains the page sections, contact form and radar canvas.
- style.css defines the palette, responsive grids, focus outline and roadmap.
- script.js renders projects and handles navigation, filters, form validation and radar.
- assets contains the supplied Pakistan-contact resume and three project screenshots.

To add a project, copy an object in projects. Give it a unique id and supply text in
the order of fields. Add new categories to the filter list. Use only trusted static
content because the templates use innerHTML. Never insert visitor input there.

## Publish
Place these files directly at the root of frdnu/portfolio on the Pages branch.
Keep assets together. Verify the published version shows the radar, then test
the PDF, screenshots, menu, keyboard navigation and mail draft on a phone.
Contact opens an email app. It cannot verify delivery.

## Credits
Claude assisted with the earlier portfolio and report. ChatGPT (Codex) assisted
with the redesign, implementation, copy, source review, testing and revised report.
Go’Tap used Claude and Codex. Inbox Copilot was team work.
Career resources are linked in the page. Project evidence comes from the linked
repositories and supplied screenshots. The canvas is an illustrative simulation.
