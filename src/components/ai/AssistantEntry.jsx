</p>

</div>

</div>

<div className = "mt-3 flex flex-wrap gap-1.5">

{CHIPS.map((chip) => (

<Link

key={chip}

to={`/assistant?q=$

{encodeURIComponent(chip)}`}

className="rounded-full border

border-rix-line bg-white/[0.02] px-2.5 py-1

text-[10.5px] text-rix-silver hover:border-rix-silver/

30 hover:text-rix-ink"

>

{chip}

</Link>

))}

</div>

<Link

to="/assistant"

className = "mt-3 inline-flex items-center

gap-1.5 text-[11.5px] font-medium text-rix-ink

hover:text-rix-red"

>

Open RIX AI <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />

</Link>

</div>

);

}
