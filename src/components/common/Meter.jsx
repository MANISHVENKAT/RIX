normal: "On track",

approaching: "Approaching limit",

near: "Near limit",

exceeded: "Over budget",

export default function Meter({ pct = 0, level = "normal", className, label }) {

const width = Math.min(100, Math.max(0, pct));

return (

<div

className={cn("h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]", className)}

role="progressbar"

aria-valuemin={0}

aria-valuemax={100}

aria-valuenow=Math.round(pct)}

aria-label={label || `${Math.round(pct)} percent of budget used `} >

<div

className="h-full rounded-full

transition-[width] duration-500"

style={{ width: `${width}%`,

background: LEVEL_COLORS[level] ||

LEVEL_COLORS.normal }}

/>

</div>

); }
