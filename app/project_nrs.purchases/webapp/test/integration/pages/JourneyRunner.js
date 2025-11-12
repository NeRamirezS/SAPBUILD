sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"projectnrs/purchases/test/integration/pages/ProductsList",
	"projectnrs/purchases/test/integration/pages/ProductsObjectPage"
], function (JourneyRunner, ProductsList, ProductsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('projectnrs/purchases') + '/test/flpSandbox.html#projectnrspurchases-tile',
        pages: {
			onTheProductsList: ProductsList,
			onTheProductsObjectPage: ProductsObjectPage
        },
        async: true
    });

    return runner;
});

