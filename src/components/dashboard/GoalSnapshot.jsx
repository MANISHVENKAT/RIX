<span className="num shrink-0 text-[11px] text-rix-muted">

{formatMoney(p.raised, currency,

{ decimals: false })} /{" "}

{formatMoney(p.target, currency,

{ decimals: false })}

</span>

</div>

<Meter pct={p.pct} level="normal" label={`$

{goal.name} progress `} />

<div className = "mt-1 flex justify-between

text-[10.5px] text-rix-muted">

<span>{p.pct.toFixed(0)}% funded</span>

<span

className="num"> {formatMoney(p.remaining, currency, { decimals: false })} to go</span>

</div>

</li>

);

})}

<li>

<Link to="/goals" className="text-[11.5px]

text-rix-silver underline decoration-rix-line

underline-offset-4 hover:text-rix-ink">

Open savings goals

</Link>

</li>

</ul>

);

}
