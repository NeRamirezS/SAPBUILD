sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"projectnrs/redemptions/test/integration/pages/RedemptionsList",
	"projectnrs/redemptions/test/integration/pages/RedemptionsObjectPage"
], function (JourneyRunner, RedemptionsList, RedemptionsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('projectnrs/redemptions') + '/test/flpSandbox.html#projectnrsredemptions-tile',
        pages: {
			onTheRedemptionsList: RedemptionsList,
			onTheRedemptionsObjectPage: RedemptionsObjectPage
        },
        async: true
    });

    return runner;
});

