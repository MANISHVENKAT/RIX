Feature-by-feature results of the last run are in the chat summary.

## Deployment

Publish the app as usual. Nothing else is required: the function, entities and shared modules deploy with it. For provider webhooks (existing payment stack), point them at 'https://rix.base44.app/functions /<functionName>`.

## Known limits

**RIX Al does not run a background fraud job.** Assessments happen when a payment is attempted and when the assistant is asked. Login and device signals are limited to what the app can observe (`new_device` flag); there is no session telemetry pipeline yet. **Credit/debit-card and gateway flows (`payments` function)** are not yet gated by the same engine - only the UPI path is enforced server-side today. **Model choice** is the platform default. If latency matters, raise the client timeout budget in `shared/ai/llm.ts` (20 s).

**Translations** cover the assistant's replies; interface labels stay English.