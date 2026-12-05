return (

<div className="grid grid-cols-2 gap-3

Ig:grid-cols-4">

{Array.from({ length: 4 }).map((_, i) => (

<div key={i} className="h-[92px]

animate-pulse rounded-2xl bg-white/[0.04]" />

);

))}

</div>

}

return (

<div className="grid grid-cols-2 gap-3

Ig:grid-cols-4">

{items(snapshot).map((item) => (

<div key = {item.label) className="glass px-3.5

py-3">

<p className="label-xs">{item.label}</p>

<p className="num mt-1.5 font-heading

text-[19px] font-semibold leading-none

text-rix-ink">

{item.value}

</p>

<p className="mt-1.5 truncate text-[10px]

text-rix-muted">{item.hint}</p>

</div>
))}
</div>
);
}
