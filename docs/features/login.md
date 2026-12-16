# Local Portal login

Set `CU_LOCAL_LOGIN_ORIGIN=http://127.0.0.1:8000` in `.env.local` and run
`npm run dev -- --hostname 127.0.0.1`. Start Laravel on the configured loopback
port with the Portal login development profile enabled.

`/login` bootstraps Laravel CSRF, submits the username and password, and uses
the session cookie issued by Laravel. An account with completed onboarding
goes to `/`. An account that needs onboarding goes to `/onboarding`, and an
account awaiting approval goes to `/onboarding/status`. Those pages still use
their existing frontend data. The component playground does not submit credentials.

**Sign out** in the navbar Account menu revokes the current Laravel device
session and returns to `/login`. An expired session also returns to `/login`.
If Laravel cannot confirm sign-out, the menu action reports the failure.
Home verifies the Laravel session and uses its role before displaying its content;
an unauthenticated visitor is redirected to `/login`. If the session service is
unavailable, Home offers a retry instead of treating the failure as a sign-out.
