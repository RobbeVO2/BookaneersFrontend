"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.processData = void 0;
var rxjs_1 = require("rxjs");
var operators_1 = require("rxjs/operators");
function processData(observable) {
    return observable.pipe((0, operators_1.startWith)({ isLoading: true, data: null, error: "" }), (0, operators_1.map)(function (data) { return ({ isLoading: false, data: data, error: "" }); }), (0, operators_1.catchError)(function (error) {
        var _a;
        var errorMessage = ((_a = error === null || error === void 0 ? void 0 : error.error) === null || _a === void 0 ? void 0 : _a.message) || (error === null || error === void 0 ? void 0 : error.message) || error.toString();
        return (0, rxjs_1.of)({ isLoading: false, data: null, error: errorMessage });
    }));
}
exports.processData = processData;
