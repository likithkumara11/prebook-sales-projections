/**
 * @NApiVersion 2.1
 * @NScriptType Suitelet
 */
define(['N/ui/serverWidget', 'N/log'], (serverWidget, log) => {

	const ARR_SAMPLE_PREBOOKS = [
		{ stItem: 'Holiday Wreath', intThisYear: 1200, intLastYear: 1000 },
		{ stItem: 'Garland Bundle', intThisYear: 800, intLastYear: 900 },
		{ stItem: 'Centerpiece Kit', intThisYear: 450, intLastYear: 300 },
		{ stItem: 'Gift Box', intThisYear: 0, intLastYear: 150 }
	];

	const getGrowth = (objRow) => {
		const intChange = objRow.intThisYear - objRow.intLastYear;
		const stPercent = objRow.intLastYear === 0 ? 'New' : `${((intChange / objRow.intLastYear) * 100).toFixed(1)}%`;
		return { intChange, stPercent };
	};

	const buildSublist = (objForm) => {
		const objSublist = objForm.addSublist({ id: 'custpage_projection', type: serverWidget.SublistType.LIST, label: 'Prebook Projection' });
		objSublist.addField({ id: 'custpage_item', type: serverWidget.FieldType.TEXT, label: 'Item' });
		objSublist.addField({ id: 'custpage_this_year', type: serverWidget.FieldType.INTEGER, label: 'This Year Prebooks' });
		objSublist.addField({ id: 'custpage_last_year', type: serverWidget.FieldType.INTEGER, label: 'Last Year Sales' });
		objSublist.addField({ id: 'custpage_change', type: serverWidget.FieldType.INTEGER, label: 'Change (Units)' });
		objSublist.addField({ id: 'custpage_percent', type: serverWidget.FieldType.TEXT, label: 'Change (%)' });
		return objSublist;
	};

	const fillSublist = (objSublist) => {
		ARR_SAMPLE_PREBOOKS.forEach((objRow, intIndex) => {
			const objGrowth = getGrowth(objRow);
			objSublist.setSublistValue({ id: 'custpage_item', line: intIndex, value: objRow.stItem });
			objSublist.setSublistValue({ id: 'custpage_this_year', line: intIndex, value: String(objRow.intThisYear) });
			objSublist.setSublistValue({ id: 'custpage_last_year', line: intIndex, value: String(objRow.intLastYear) });
			objSublist.setSublistValue({ id: 'custpage_change', line: intIndex, value: String(objGrowth.intChange) });
			objSublist.setSublistValue({ id: 'custpage_percent', line: intIndex, value: objGrowth.stPercent });
		});
	};

	const onRequest = (context) => {
		try {
			const objForm = serverWidget.createForm({ title: 'Prebook Sales Projections (Sample)' });
			fillSublist(buildSublist(objForm));
			log.audit({ title: 'Prebook projection sample', details: `Items shown: ${ARR_SAMPLE_PREBOOKS.length}` });
			context.response.writePage(objForm);
		} catch (error) {
			log.error({ title: 'Prebook projection sample failed', details: error.message });
			context.response.write('Something went wrong while loading the prebook projection sample.');
		}
	};

	return { onRequest };
});
