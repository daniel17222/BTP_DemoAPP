sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"demoappapi/redemptions/test/integration/pages/RedemptionsList",
	"demoappapi/redemptions/test/integration/pages/RedemptionsObjectPage"
], function (JourneyRunner, RedemptionsList, RedemptionsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('demoappapi/redemptions') + '/test/flpSandbox.html#demoappapiredemptions-tile',
        pages: {
			onTheRedemptionsList: RedemptionsList,
			onTheRedemptionsObjectPage: RedemptionsObjectPage
        },
        async: true
    });

    return runner;
});

