import { cn } from "@/lib/utils";

export default function StatCard({ label, value,

hint, tone = "default", icon: Icon }) {

const tones = {

};

default: "text-rix-ink",

positive: "text-emerald-400",

negative: "text-rix-red",

accent: "text-rix-indigo",

muted: "text-rix-silver",

return (

<div className="glass glass-hover p-4 sm:p-5">

<div className = "flex items-start

justify-between gap-2">

<p className="label-xs"> {label}</p>

{Icon && <Icon className="h-3.5 w-3.5

text-rix-muted" aria-hidden="true" />}

</div>

<p className={cn("num mt-3 font-heading

text-[22px] font-semibold leading-none

sm:text-[25px]", tones[tone])}>

{value}

</p>

{hint && <p className="mt-2 text-[11.5px]

leading-snug text-rix-muted">{hint}</p>}

</div>
);
}
