export default function InsightList({ items = [], emptyLabel = "Add a few transactions to unlock insights." }) {

if (!items.length) {

return <p className="py-6 text-center

text-[12px] text-rix-muted">{emptyLabel}</p>; }

return (

<ul className="space-y-3.5">

{items.map((item) => (

<li key = {item.id} className="flex gap-3">

<span

className="mt-1.5 h-1.5 w-1.5 shrink-0

rounded-full"

style={{ background: TONE[item.tone] ||

TONE.info }}

aria-hidden="true"

/>

<div className="min-w-0">

<p className="text-[12.5px] font-medium

leading-snug text-rix-ink">{item.title}</p>

<p className="mt-0.5 text-[11.5px]

leading-relaxed text-rix-muted">{item.detail}</p>

</div>

</li>

))}

</ul>
);
}
