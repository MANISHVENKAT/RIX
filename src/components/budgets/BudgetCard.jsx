<Trash2 className="h-3.5 w-3.5"

aria-hidden="true" />

</button>

</div>

</div>

<p className="num mt-4 font-heading

text-[20px] font-semibold text-rix-ink">

{formatMoney(status.spent, currency)}

</p>

<Meter

className="mt-3"

pct={status.pct}

level={status.level}

label={`${status.categoryName} budget $

{LEVEL_LABELS [status.level].toLowerCase()}`}

/>

<div className="mt-2 flex items-baseline

justify-between text-[10.5px] text-rix-muted">

<span>{LEVEL_LABELS[status.level]}</span>

<span className="num">

{status.pct.toFixed(0)}%.

{formatMoney(Math.abs(status.remaining),

currency, { decimals: false })}{" "}

{over? "over": "left"}

</span>

</div>

</div>

);

}
