/**
 * The custom logic attached to the Redemptions entity to deduct the redemption amount from the customer's total reward points and add that to their total redeemed points after creating or updating a redemption.
 * @After(event = { "CREATE","UPDATE" }, entity = "project_nrsSrv.Redemptions")
 * @param {(Object|Object[])} results - For the After phase only: the results of the event processing
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
*/
module.exports = async function(results, request) {
  const { Customers } = cds.entities;

  // Ensure results is an array for consistent processing
  if (!Array.isArray(results)) {
    results = [results];
  }

  for (const redemption of results) {
    if (!redemption || !redemption.customer_ID || redemption.redeemedAmount === undefined) {
      continue; // Skip if redemption is undefined or missing necessary fields
    }

    const customerID = redemption.customer_ID;
    const redeemedAmount = redemption.redeemedAmount;

    // Fetch the current customer data
    const customer = await SELECT.one.from(Customers).where({ ID: customerID });

    if (customer) {
      // Calculate new values
      const newTotalRewardPoints = customer.totalRewardPoints - redeemedAmount;
      const newTotalRedeemedRewardPoints = customer.totalRedeemedRewardPoints + redeemedAmount;

      // Update the customer record
      await UPDATE(Customers).set({
        totalRewardPoints: newTotalRewardPoints,
        totalRedeemedRewardPoints: newTotalRedeemedRewardPoints
      }).where({ ID: customerID });
    }
  }
}
