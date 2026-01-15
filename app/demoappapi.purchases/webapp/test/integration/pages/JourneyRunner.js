sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"demoappapi/purchases/test/integration/pages/PurchasesList",
	"demoappapi/purchases/test/integration/pages/PurchasesObjectPage"
], function (JourneyRunner, PurchasesList, PurchasesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('demoappapi/purchases') + '/test/flpSandbox.html#demoappapipurchases-tile',
        pages: {
			onThePurchasesList: PurchasesList,
			onThePurchasesObjectPage: PurchasesObjectPage
        },
        async: true
    });

    return runner;
});

