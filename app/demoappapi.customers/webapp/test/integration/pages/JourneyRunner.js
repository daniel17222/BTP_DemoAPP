sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"demoappapi/customers/test/integration/pages/CustomersList",
	"demoappapi/customers/test/integration/pages/CustomersObjectPage"
], function (JourneyRunner, CustomersList, CustomersObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('demoappapi/customers') + '/test/flpSandbox.html#demoappapicustomers-tile',
        pages: {
			onTheCustomersList: CustomersList,
			onTheCustomersObjectPage: CustomersObjectPage
        },
        async: true
    });

    return runner;
});

