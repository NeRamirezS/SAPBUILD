/**
 * The custom logic attached to the Redemptions entity to validate that the customer has enough reward points before creating or updating a redemption.
 * @Before(event = { "CREATE","UPDATE" }, entity = "project_nrsSrv.Redemptions")
 * @param {cds.Request} request - User information, tenant-specific CDS model, headers and query parameters
*/
module.exports = async function(request) {
  const { Redemptions, Customers } = cds.entities;
  
  // Extract the customer ID and redeemed amount from the request data
  const { customer_ID, redeemedAmount } = request.data;
  
  // Ensure customer_ID and redeemedAmount are defined
  if (!customer_ID || redeemedAmount === undefined) {
    request.reject(400, 'Customer ID and redeemed amount must be provided.');
    return;
  }
  
  // Fetch the customer details to check reward points
  const customer = await SELECT.one.from(Customers).where({ ID: customer_ID });
  
  // Ensure the customer exists
  if (!customer) {
    request.reject(404, 'Customer not found.');
    return;
  }
  
  // Calculate available reward points
  const availableRewardPoints = customer.totalRewardPoints - customer.totalRedeemedRewardPoints;
  
  // Validate if the customer has enough reward points
  if (redeemedAmount > availableRewardPoints) {
    request.reject(400, 'Insufficient reward points for redemption.');
  }
};
