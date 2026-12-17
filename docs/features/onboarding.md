# Portal onboarding

`/onboarding` loads the current state, reference name, and active department catalog from `GET /api/portal/onboarding`. The form posts the name, department code, and international WhatsApp number with the Portal CSRF token. Field validation errors return the user to the relevant step.

Laravel persists the submission and determines the destination. `completed` goes to Home (`/`). `pending` opens `/onboarding/status`, which refreshes the status every 15 seconds while pending and responds to approval, rejection, and expired sessions. The component playground uses local preview data.

**Continue** shows a spinner from valid submission through the request and any resulting navigation. If submission fails, the button becomes available again.
