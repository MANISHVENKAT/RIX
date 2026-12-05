export default function EmptyState({ icon: Icon, title, description, action }) {

return (

<div className="flex flex-col items-center

justify-center rounded-2xl border border-dashed

border-rix-line bg-white/[0.015] px-6 py-12

text-center">

{Icon && (

<span className="mb-4 grid h-11 w-11

place-items-center rounded-full border

border-rix-line bg-white/[0.04]">

<Icon className="h-4.5 w-4.5 text-rix-muted"

aria-hidden="true" />

</span>

)}

<p className="font-heading text-[15px]

font-medium text-rix-ink">{title}</p>

{description && <p className="mt-1.5

max-w-sm text-[12.5px] leading-relaxed

text-rix-muted">{description}</p>}

</div>

{action && <div className="mt-5">{action}</div>} ); }
