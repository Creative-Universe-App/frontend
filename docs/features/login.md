# Local Portal login

Set `CU_LOCAL_LOGIN_ORIGIN=http://127.0.0.1:8000` in `.env.local` and run
`npm run dev -- --hostname 127.0.0.1`. Start Laravel on the configured loopback
port with the Portal login development profile enabled.

`/login` bootstraps Laravel CSRF, submits the username and password, and uses
the session cookie issued by Laravel. An account with completed onboarding
goes to `/`. An account that needs onboarding goes to `/onboarding`, and an
account awaiting approval goes to `/onboarding/status`. Both pages use the
[Laravel onboarding API](onboarding.md). The component playground does not submit credentials.

**Sign out** in the navbar Account menu revokes the current Laravel device
session and returns to `/login`. An expired session also returns to `/login`.
If Laravel cannot confirm sign-out, the menu action reports the failure.
Home shares the [Portal session and account cache](account.md#cache-selama-navigasi-portal) with Account. It shows a Spectrum 2 progress circle during initial verification
and uses the verified role before displaying its content;
an unauthenticated visitor is redirected to `/login`. If the session service is
unavailable, Home offers a retry instead of treating the failure as a sign-out.

**Sign in** is full-width on mobile and compact and right-aligned on desktop from the first render. It shows a spinner from valid submission through the request and any resulting navigation. If submission fails, the button becomes available again.
