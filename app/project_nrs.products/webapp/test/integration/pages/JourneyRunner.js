sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"projectnrs/products/test/integration/pages/ProductsList",
	"projectnrs/products/test/integration/pages/ProductsObjectPage"
], function (JourneyRunner, ProductsList, ProductsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('projectnrs/products') + '/test/flpSandbox.html#projectnrsproducts-tile',
        pages: {
			onTheProductsList: ProductsList,
			onTheProductsObjectPage: ProductsObjectPage
        },
        async: true
    });

    return runner;
});

