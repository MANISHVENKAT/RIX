text-rix-ink">{b.categoryName}</span>

<span className="num shrink-0 text-[11px]

text-rix-muted">

{formatMoney(b.spent, currency,

{ decimals: false })}/{" "}

{formatMoney(b.limit, currency, { decimals:

false })}

</span>

</div>

<Meter pct={b.pct} level={b.level}

label={`${b.categoryName} budget, $

{LEVEL_LABELS[b.level]}`} />

<div className="mt-1 flex justify-between

text-[10.5px] text-rix-muted">

<span>{LEVEL_LABELS[b.level]}</span>

<span className="num">{b.pct.toFixed(0)}

%</span>

</div>

</li>

))}

<li>

<Link to="/budgets" className="text-[11.5px]

text-rix-silver underline decoration-rix-line

underline-offset-4 hover:text-rix-ink">

Manage budgets

</Link>

</li>

</ul>

);

}
