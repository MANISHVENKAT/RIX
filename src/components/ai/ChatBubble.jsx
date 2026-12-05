return (

<div className = "flex items-center gap-2.5"

aria-live="polite">

<span className="grid h-7 w-7

place-items-center rounded-full border

border-rix-line bg-white/[0.04]">

<Sparkles className="h-3.5 w-3.5

text-rix-indigo" aria-hidden="true" />

</span>

<div className="flex items-center gap-2

rounded-2xl rounded-tl-md border border-rix-line

bg-white/[0.03] px-3.5 py-2.5">

<span className = "flex gap-1"

aria-hidden="true">

{[0, 1, 2].map((i) => (

<span

key={i}

className={cn("h-1.5 w-1.5 rounded-full

bg-rix-silver", "animate-bounce")}

style={{ animation Delay: `${i * 120}ms`,

animation Duration: "900ms" }}

/>

))}

</span>

<span className="text-[11px]

text-rix-muted">{label}</span>

</div>

</div>

);

}
