import { cn } from "@/lib/utils";

export default function SectionCard({ title, subtitle, action, children, className,

bodyClassName }) {

return (

<section className={cn("glass p-5",

className)}>

{(title || action) && (

<header className="mb-4 flex items-start

justify-between gap-3">

<div>

{title && <h3 className="font-heading

text-[14.5px] font-medium text-rix-ink">{title}</h3>}

{subtitle && <p className="mt-1

text-[11.5px] leading-snug

text-rix-muted">{subtitle}</p>}

</div>

{action}

</header>

)}

<div className={bodyClassName}>{children}

</div>

</section>

);
}
