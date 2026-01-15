/**
 * The custom logic attached to the Purchases entity to recalculate total purchase value and reward points after an existing purchase is updated.
 * @After(event = { "UPDATE" }, entity = "demoAppAPISrv.Purchases")
 * @param {(Object|Object[])} results - For the After phase only: the results of the event processing
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
*/
module.exports = async function(results, request) {
  const { Customers, Purchases } = cds.entities;

  // Ensure results is an array
  if (!Array.isArray(results)) {
    results = [results];
  }

  for (const purchase of results) {
    const customerId = purchase.customer_ID;
    if (!customerId) continue;

    // Calculate total purchase value and reward points for the customer
    const purchases = await SELECT.from(Purchases).where({ customer_ID: customerId });
    const totalPurchaseValue = purchases.reduce((sum, p) => sum + (p.purchaseValue || 0), 0);
    const totalRewardPoints = purchases.reduce((sum, p) => sum + (p.rewardPoints || 0), 0);

    // Update the customer record
    await cds.run(UPDATE(Customers).set({
      totalPurchaseValue,
      totalRewardPoints
    }).where({ ID: customerId }));
  }
}
