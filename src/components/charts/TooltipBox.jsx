import { formatMoney } from "@/lib/money";

export default function TooltipBox({ active,

payload, label, currency = "INR" }) {

if (!active || !payload?.length) return null;

return (

<div className="rounded-xl border

border-rix-line bg-rix-panel/95 px-3 py-2

text-[11.5px] shadow-2xl backdrop-blur">

{label && <p className="mb-1.5

text-[10.5px] uppercase tracking-[0.12em]

text-rix-muted">{label}</p>}

{payload.map((entry) => (

<p key={entry.dataKey} className="num flex

items-center gap-2 text-rix-ink">

<span

className="h-1.5 w-1.5 rounded-full"

style={{ background: entry.color || entry.fill ||

"#C0C0C0" }}

/>

<span

className = "text-rix-muted">{entry.name}</span>

{formatMoney ((Number (entry.value) || 0) *

100, currency)}

</p>

))}
</div>
);
}
