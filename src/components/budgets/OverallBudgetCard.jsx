Cancel

</button>

)}

</div>

{error && (

<p className="text-[11px] text-rix-red"

role="alert">

{error}

</p>

)}

</div>

):(

<div className="mt-4">

<div className = "mb-2 flex justify-between

text-[11px] text-rix-muted">

<span>

{formatMoney(spent, currency)} spent

{formatMoney (Math.max(limit - spent, 0),

currency)} left

</span>

<span className="num">{pct.toFixed(0)}

%</span>

</div>

<Meter pct={pct} level={level} label="Overall

monthly budget utilisation" />

</div>

)}

</section>

);

}
