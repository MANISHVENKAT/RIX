demoGoallds } }); }

await

base44.entities. Transaction.deleteMany({ is_demo:

true });

await

base44.entities.Budget.deleteMany({ is_demo:

true });

await base44.entities.Saving sGoal.deleteMany({ is_demo: true }); }

export async function resetDemoData() {

}

await clearDemoData();

await seedDemoData();

export async function delete All UserData() {

await base44.entities. Transaction.delete Many({});

await base44.entities. Budget.deleteMany({});

await base44.entities. Savings Contribution.delete

Many({});

await

base44.entities. Savings Goal.delete Many({});

await base44.entities. Category.delete Many({});

await base44.entities.Transaction Template.delete Many({});
await base44.entities. Wallet.deleteMany({});
}
