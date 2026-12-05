export default function

Suggested Questions({ items, onPick, disabled }) {

return (

<div>

<p className="label-xs mb-2">Try asking</p>

<div className="flex flex-wrap gap-1.5">

{items.map((question) => (

<button

key={question}

type="button"

onClick={() => onPick(question)}

disabled = {disabled}

className="rounded-full border

border-rix-line bg-white/[0.02] px-3 py-1.5

text-left text-[11.5px] leading-snug text-rix-silver transition-colors hover:border-rix-silver/30 hover:bg-white/[0.05] hover:text-rix-ink

disabled:opacity-50"

>

{question}

</button>

))}

</div>

</div>

);

}
