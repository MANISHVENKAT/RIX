return <p className="py-5 text-[12px]

text-rix-muted"> No transactions in this period

yet.</p>;

}

return (

<div>

<ul className = "divide-y divide-rix-line">

{transactions.map((t) => (

<li key={t.id}>

<TransactionRow

transaction={t}

category Map={categoryMap}

walletMap = {walletMap}

currency = {currency}

onClick={onSelect}

/>

</li>

))}

</ul>

<Link

to="/transactions"

className = "mt-3 inline-block text-[11.5px]

text-rix-silver underline decoration-rix-line

underline-offset-4 hover:text-rix-ink"

>

All transactions
</Link>
</div>
);
}
