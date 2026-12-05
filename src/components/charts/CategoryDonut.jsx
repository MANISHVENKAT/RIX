padding Angle={2}

stroke="none"

onClick={(entry) => onSelect?.

(entry?.payload?.key || entry?.key)}

>

{series.map((entry) => (

<Cell

key={entry.key}

fill={entry.color}

className={onSelect? "cursor-pointer" :

undefined}

/>

))}

</Pie>

</PieChart>

</ResponsiveContainer>

<div className="pointer-events-none absolute inset-0 grid place-content-center text-center">

<p className="label-xs">Spent</p>

<p className="num mt-1 font-heading

text-[17px] font-semibold text-rix-ink">

{formatMoney (total, currency, { decimals:

false })}

</p>

<p className="mt-0.5 text-[10px]

</div>

text-rix-muted">{series.length} categories</p> );

</div>

}
