amount mismatch becomes `DISPUTED`.

## Deployment

1. Complete provider onboarding/KYC and obtain live keys.

2. Add live secrets; set

`CASHFREE_ENV=production

3. Register the webhook URLs above and paste the webhook secrets.

4. Run a 1 live test per provider, confirm webhook delivery in Payment ops.

5. Turn on both providers in Payment ops and choose the routing strategy.

6. Publish the app.

## Compliance notes

* RIX does **not** operate a stored-value wallet.

The Wallets feature is a local tracking ledger for the user's own accounts; it holds no customer funds.

* RIX does not claim NPCI connectivity or TPAP status. UPI collection runs through the authorised payment aggregators integrated above.

* No raw card data, UPI PIN or banking credentials are stored by RIX.

* Payment data stays with the provider; RIX stores only transaction references and amounts.