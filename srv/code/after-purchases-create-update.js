/**
 * The custom logic attached to the Purchases entity to calculate reward points based on the purchase value and update the total purchase value and total reward points of the related customer after creating or updating a purchase.
 * @After(event = { "CREATE","UPDATE" }, entity = "project_nrsSrv.Purchases")
 * @param {(Object|Object[])} results - For the After phase only: the results of the event processing
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 */
module.exports = async function(results, request) {
    const { Customers } = cds.entities;

    // Ensure results is an array for consistent processing
    if (!Array.isArray(results)) {
        results = [results];
    }

    for (const purchase of results) {
        if (!purchase || !purchase.customer_ID || purchase.purchaseValue === undefined) continue;

        // Calculate reward points based on purchase value
        const rewardPoints = purchase.purchaseValue * 0.1; // Assuming 10% of purchase value as reward points

        // Update the purchase with calculated reward points
        purchase.rewardPoints = rewardPoints;

        // Fetch the related customer
        const customer = await SELECT.one.from(Customers).where({ ID: purchase.customer_ID });

        if (customer) {
            // Update total purchase value and total reward points for the customer
            customer.totalPurchaseValue = (customer.totalPurchaseValue || 0) + purchase.purchaseValue;
            customer.totalRewardPoints = (customer.totalRewardPoints || 0) + rewardPoints;

            // Update the customer record
            await UPDATE(Customers).set({
                totalPurchaseValue: customer.totalPurchaseValue,
                totalRewardPoints: customer.totalRewardPoints
            }).where({ ID: customer.ID });
        }
    }
}
