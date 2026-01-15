/**
 * The custom logic attached to the Redemptions entity to validate that the redemption amount does not exceed the customer's total reward points before a new redemption is created.
 * @Before(event = { "CREATE" }, entity = "demoAppAPISrv.Redemptions")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 */
module.exports = async function(request) {
    const { Redemptions, Customers } = cds.entities;
    const { customer_ID, redeemedAmount } = request.data;

    if (!customer_ID || redeemedAmount === undefined) {
        return request.reject(400, 'Customer ID and redeemed amount must be provided.');
    }

    const customer = await SELECT.one.from(Customers).where({ ID: customer_ID });

    if (!customer) {
        return request.reject(404, 'Customer not found.');
    }

    const availableRewardPoints = customer.totalRewardPoints - customer.totalRedeemedRewardPoints;

    if (redeemedAmount > availableRewardPoints) {
        return request.reject(400, 'Redemption amount exceeds available reward points.');
    }
};
