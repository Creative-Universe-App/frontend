# Local Portal login

Set `CU_LOCAL_LOGIN_ORIGIN=http://127.0.0.1:8000` in `.env.local` and run
`npm run dev -- --hostname 127.0.0.1`. Start Laravel on the configured loopback
port with the Portal login development profile enabled.

`/login` starts Laravel CSRF bootstrap as soon as the page opens. Sign in reuses
the recent response and current CSRF cookie, and requests a fresh token when the
preparation fails or expires. Laravel checks the submitted credentials and issues
the session cookie. An account with completed onboarding
goes to `/`. An account that needs onboarding goes to `/onboarding`, and an
account awaiting approval goes to `/onboarding/status`. Both pages use the
[Laravel onboarding API](onboarding.md). The component playground does not submit credentials.

**Sign out** in the navbar Account menu revokes the current Laravel device
session and returns to `/login`. An expired session also returns to `/login`.
If Laravel cannot confirm sign-out, the menu action reports the failure.
Home shares the [Portal session and account cache](account.md#cache-selama-navigasi-portal) with Account. In staging development, a request to `/` without any cookies redirects to `/login` before invoking Laravel. A direct load or reload with cookies starts the session request before hydration and gives it four seconds. After successful sign-in, verification starts while the Home route loads and has up to eight seconds. Home shows a Spectrum 2 progress circle while it still needs verification and uses the verified role before displaying its content. An unauthenticated visitor is redirected to `/login`. Home offers a retry if verification remains unavailable.

**Sign in** is full-width on mobile and compact and right-aligned on desktop from the first render. It shows a spinner from valid submission through the request and any resulting navigation. If submission fails, the button becomes available again.
