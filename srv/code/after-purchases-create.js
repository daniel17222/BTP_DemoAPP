/**
 * The custom logic attached to the Purchases entity to calculate reward points based on the purchase value after a new purchase is created.
 * @After(event = { "CREATE" }, entity = "demoAppAPISrv.Purchases")
 * @param {(Object|Object[])} results - For the After phase only: the results of the event processing
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
*/
module.exports = async function(results, request) {
    const { Customers } = cds.entities;

    // Ensure results is an array for consistent processing
    if (!Array.isArray(results)) results = [results];

    for (const purchase of results) {
        if (!purchase || !purchase.purchaseValue || !purchase.customer_ID) continue;

        // Calculate reward points based on purchase value
        const rewardPoints = Math.floor(purchase.purchaseValue / 10); // Example: 1 point for every 10 currency units

        // Update the reward points in the purchase
        purchase.rewardPoints = rewardPoints;

        // Update the customer's total reward points
        const customer = await SELECT.one.from(Customers).where({ ID: purchase.customer_ID });
        if (customer) {
            const updatedTotalRewardPoints = (customer.totalRewardPoints || 0) + rewardPoints;
            await UPDATE(Customers).set({ totalRewardPoints: updatedTotalRewardPoints }).where({ ID: purchase.customer_ID });
        }
    }
}
