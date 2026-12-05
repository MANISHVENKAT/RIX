${Math.random().toString(36).slice(2, 7)}`;

const shared = {

type: "transfer",

category: "transfer",

amount_cents: amountCents,

date,

notes: note,

}; transfer_id: transferld,

const outgoing = await

base44.entities. Transaction.create({

...shared,

title: 'Transfer to ${to.name}`,

wallet_id: from.id,

transfer_direction: "out",

});

try {

await base44.entities. Transaction.create({

...shared,

title: 'Transfer from ${from.name}`,

wallet_id: to.id,

transfer_direction: "in",

});

} catch (err) {

await base44.entities.Transaction.delete(outgoing.id); throw err;

}
return transferld;
}
