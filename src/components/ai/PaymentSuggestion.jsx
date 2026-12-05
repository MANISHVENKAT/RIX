<Link

to={`/pay?${params.toString()}`}

className="inline-flex shrink-0 items-center

gap-1.5 rounded-xl bg-rix-red px-3 py-2 text-[12px]

font-medium text-white"

>

Review payment <ArrowRight

className="h-3.5 w-3.5" aria-hidden="true" />

</Link>

</div>

{!payment.resolved && (

<p className="mt-2 flex items-start gap-2 text-[10.5px] leading-snug text-amber-200">

<Alert Triangle className="mt-0.5 h-3 w-3

shrink-0" aria-hidden="true" />

That name is not in your payment history, so nothing is filled in. Check the recipient in the UPI app

before authorising.

</p>

)}

<p className="mt-2 text-[10.5px]

leading-relaxed text-rix-muted">

{note || "RIX never pays from a chat message.

The payment screen, your review and your UPI app

decide."}

</p>
</div>
}

);
