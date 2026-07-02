# GamrHaus Landing Page

Welcome to the **GamrHaus** landing page, built for high-performance pre-launch validation. This static, production-ready website is optimized to capture gamer waitlists and organizational/B2B leads.

---

## 🛠️ Project Structure
```text
GamrHaus-landing/
├── index.html   # Main page layout (SEO tags, navigation, sections, modals)
├── styles.css   # Styling (Inter typography, #E63946 brand theme, responsive styling)
├── script.js    # Logic (Modals, FAQ accordions, form logging, smooth scrolling)
└── README.md    # Documentation
```

---

## 🚀 How to Run Locally
1. **Direct Execution:** Simply double-click the `index.html` file in your file explorer to open it in any modern browser.
2. **Local Server (Recommended for testing production features):** If you have Node.js installed, you can spin up a static server from the project directory:
   ```bash
   npx serve .
   ```
   Or using Python:
   ```bash
   python -m http.server 8000
   ```

---

## 🎨 Branding & Styling Specs Applied
* **Primary Red:** `#E63946` exclusively used for active states, CTA backgrounds, borders, highlights, and the letter **"R"** in "GamrHaus" logo.
* **Pure White Background:** `#FFFFFF` used across the entire page (explicitly no dark mode support).
* **Typography:** Imported Google Fonts **Inter** (`Inter:wght@400;500;700;800;900`). Heavy, blocky weights are used for headlines with balanced regular weights for secondary copy.
* **Diagonal Slashes:** Segmented `/` red slashes separate key page sections to serve as dynamic indicators.
* **Silhouettes:** Inline SVGs render controller and company bracket diagrams matching the branding colors with a soft blurred red radial glow effect.

---

## 📩 Form Integrations (API Configurations)
Form submissions are handled in `script.js`. By default, they log entered information to the browser console and display a success message alert box.

To hook these forms up to marketing APIs, open [script.js](file:///c:/Users/USER/Desktop/GamrHaus-landing/script.js) and locate the following sections:

### 1. Player Waitlist Form (Mailchimp / ConvertKit)
Look for the `API INTEGRATION PLACEHOLDER` in [script.js:L157-184](file:///c:/Users/USER/Desktop/GamrHaus-landing/script.js#L157-L184). Replace the placeholder comment with a fetch request pointing to your subscription endpoint or serverless function:
```javascript
fetch('https://api.yourprovider.com/subscribe', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: email })
});
```

### 2. Corporate B2B Booking Form (HubSpot / Calendly / Zapier Webhook)
Look for the B2B CRM placeholder in [script.js:L218-245](file:///c:/Users/USER/Desktop/GamrHaus-landing/script.js#L218-L245). Replace it with your CRM capture webhook:
```javascript
fetch('https://hooks.zapier.com/hooks/catch/xxxxxx/xxxxxx/', {
    method: 'POST',
    body: JSON.stringify(submissionData)
});
```
