sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"projectnrs/customers/test/integration/pages/CustomersList",
	"projectnrs/customers/test/integration/pages/CustomersObjectPage"
], function (JourneyRunner, CustomersList, CustomersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('projectnrs/customers') + '/test/flpSandbox.html#projectnrscustomers-tile',
        pages: {
			onTheCustomersList: CustomersList,
			onTheCustomersObjectPage: CustomersObjectPage
        },
        async: true
    });

    return runner;
});

