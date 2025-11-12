/**
 * The custom logic attached to the Purchases entity to validate the purchase value and ensure the customer has enough reward points for redemption before creating or updating a purchase.
 * @Before(event = { "CREATE","UPDATE" }, entity = "project_nrsSrv.Purchases")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
 */
module.exports = async function(request) {
  const { Purchases, Customers } = cds.entities;
  const { data } = request;

  // Validate if purchaseValue is defined and greater than zero
  if (data.purchaseValue === undefined || data.purchaseValue <= 0) {
    return request.error(400, 'Purchase value must be greater than zero.');
  }

  // Validate if customer ID is provided
  if (!data.customer_ID) {
    return request.error(400, 'Customer ID must be provided.');
  }

  // Fetch the customer details
  const customer = await SELECT.one.from(Customers).where({ ID: data.customer_ID });

  // Check if the customer exists
  if (!customer) {
    return request.error(404, 'Customer not found.');
  }

  // Calculate the total reward points available for redemption
  const availableRewardPoints = customer.totalRewardPoints - customer.totalRedeemedRewardPoints;

  // Validate if the customer has enough reward points for redemption
  if (data.rewardPoints > availableRewardPoints) {
    return request.error(400, 'Insufficient reward points for redemption.');
  }
};
