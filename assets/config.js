/* =====================================================================
   SITE CONFIGURATION: edit this file only. No other code needs to change.
   ===================================================================== */
window.SITE_CONFIG = {
  /* Case studies: paste each verified Google Docs link (must start with https://).
     Leave a value empty to show a "Case Study Coming Soon" button. Each project needs its own document. */
  MOMCARE_CASE_STUDY_URL: "https://docs.google.com/document/d/1I3ezeRd7c0sgvJw1rr9_cDUvZS7oT04ThoZUhtzNNQc/edit?usp=sharing",
  BUILDTRACK_CASE_STUDY_URL: "",
  FLORACONNECT_CASE_STUDY_URL: "",

  /* Optional: your LinkedIn profile address, e.g. https://www.linkedin.com/in/your-name */
  LINKEDIN_URL: "https://www.linkedin.com/in/surya-ganesan-7aa439201/",

  /* PHASE 2 (contact form backend): paste the Google Apps Script web-app URL here.
     While this is empty the form does NOT pretend to send anything.
     Planned sheet: "Surya Ganesan - Portfolio Enquiries"
     Planned columns: Submission ID, Timestamp, Full Name, Email Address, Subject, Message, Source, Email Status
     The script should reply with JSON: { "status": "success", "emailStatus": "sent" | "failed", "id": "..." } */
  GOOGLE_APPS_SCRIPT_URL: ""
};
