# LinkedIn Landing Page
 
A one-page landing page for a LinkedIn growth strategist. Visitors can book a ₹1 LinkedIn audit or submit a lead form. Form submissions are saved to a Google Sheet.
 
## Files
 
- `index.html` - the website (HTML, CSS and JavaScript in one file).
- `Code.gs` - the Google Apps Script that saves form submissions to the sheet.
- `README.md` - this file.
 
## Tools Used
 
- **Figma** - design source for the page layout, colors and content.
- **HTML, CSS, JavaScript** - built the responsive page.
- **Google Sheets** - stores the form responses.
- **Google Apps Script** - receives form data and writes it to the sheet.
- **Cashfree** - payment page for the ₹1 audit.
 
## Setup
 
1. Open your Google Sheet, then go to **Extensions → Apps Script**.
2. Paste the contents of `Code.gs` and save.
3. Open `index.html` in a browser.
 
## Testing
 
- Submit the form on the page and check the **Responses** tab in your sheet.
- If no row appears, check the script's **Executions** log under **Apps Script → Executions**.
 
