'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	getCourtAuctionDocs: { path: "/rest/court_auction_docs", method: "POST" },
};

/** 법원 경매 문서 조회 */
function getCourtAuctionDocs(input, options) {
	return request(OPS.getCourtAuctionDocs, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		getCourtAuctionDocs: bind(getCourtAuctionDocs),
	};
}

module.exports = getCourtAuctionDocs;
module.exports.default = getCourtAuctionDocs;
Object.assign(module.exports, { getCourtAuctionDocs, createClient, ApickError });
