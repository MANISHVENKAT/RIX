overview` returns real counts (devices, sessions, payments, events) and only the recommendations that apply.

- A ₹9,000 test expense raised exactly one `large_amount` alert with the explanation

"₹9,000, well above your typical expense of about

691"; the test record and alert were then deleted.

`submitReport` returns a case reference;

`reports` lists it; a sixth report within an hour is refused (429).

`saveSettings' persists and writes a

settings_change` event.

export returns the caller's own records;

`sessions` and `devices`list real records.

## Not done (and why)

- **Token revocation** - the platform owns session tokens; RIX Shield can end its own records, not the token.

**Email / push delivery of alerts** - preferences are stored; delivery depends on the channels configured for the account.

**Automated test suite** the checks above

were run against the live function; there is no CI runner in this project.

**Payment initiation events in 'Security Event`**

payment integrity is already audited server-side in `PaymentEvent`, so it was not duplicated.