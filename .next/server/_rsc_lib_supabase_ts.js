"use strict";
/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
exports.id = "_rsc_lib_supabase_ts";
exports.ids = ["_rsc_lib_supabase_ts"];
exports.modules = {

/***/ "(rsc)/./lib/supabase.ts":
/*!*************************!*\
  !*** ./lib/supabase.ts ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   createSupabaseClient: () => (/* binding */ createSupabaseClient)\n/* harmony export */ });\n/* harmony import */ var _supabase_supabase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @supabase/supabase-js */ \"(rsc)/./node_modules/@supabase/supabase-js/dist/module/index.js\");\n\nfunction createSupabaseClient() {\n    const url = \"https://xikgychmeylyoqagsxoe.supabase.co\";\n    const anonKey = \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhpa2d5Y2htZXlseW9xYWdzeG9lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUyMzQ4MDAsImV4cCI6MjA3MDgxMDgwMH0.kVj1uT0ZbyilF70TkMtgYpfTuWQbickagzfJJ_uy_mY\";\n    if (!url || !anonKey) return null;\n    if (!globalThis.__supabaseClient) {\n        globalThis.__supabaseClient = (0,_supabase_supabase_js__WEBPACK_IMPORTED_MODULE_0__.createClient)(url, anonKey);\n    }\n    return globalThis.__supabaseClient;\n}\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiKHJzYykvLi9saWIvc3VwYWJhc2UudHMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBeUU7QUFPbEUsU0FBU0M7SUFDZixNQUFNQyxNQUFNQywwQ0FBb0M7SUFDaEQsTUFBTUcsVUFBVUgsa05BQXlDO0lBQ3pELElBQUksQ0FBQ0QsT0FBTyxDQUFDSSxTQUFTLE9BQU87SUFDN0IsSUFBSSxDQUFDRSxXQUFXQyxnQkFBZ0IsRUFBRTtRQUNqQ0QsV0FBV0MsZ0JBQWdCLEdBQUdULG1FQUFZQSxDQUFDRSxLQUFLSTtJQUNqRDtJQUNBLE9BQU9FLFdBQVdDLGdCQUFnQjtBQUNuQyIsInNvdXJjZXMiOlsid2VicGFjazovL3lha2luZGEtbmVsZXItdmFyLy4vbGliL3N1cGFiYXNlLnRzP2M5OWYiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgY3JlYXRlQ2xpZW50LCB0eXBlIFN1cGFiYXNlQ2xpZW50IH0gZnJvbSAnQHN1cGFiYXNlL3N1cGFiYXNlLWpzJ1xyXG5cclxuZGVjbGFyZSBnbG9iYWwge1xyXG5cdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby12YXJcclxuXHR2YXIgX19zdXBhYmFzZUNsaWVudDogU3VwYWJhc2VDbGllbnQgfCB1bmRlZmluZWRcclxufVxyXG5cclxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVN1cGFiYXNlQ2xpZW50KCkge1xyXG5cdGNvbnN0IHVybCA9IHByb2Nlc3MuZW52Lk5FWFRfUFVCTElDX1NVUEFCQVNFX1VSTFxyXG5cdGNvbnN0IGFub25LZXkgPSBwcm9jZXNzLmVudi5ORVhUX1BVQkxJQ19TVVBBQkFTRV9BTk9OX0tFWVxyXG5cdGlmICghdXJsIHx8ICFhbm9uS2V5KSByZXR1cm4gbnVsbFxyXG5cdGlmICghZ2xvYmFsVGhpcy5fX3N1cGFiYXNlQ2xpZW50KSB7XHJcblx0XHRnbG9iYWxUaGlzLl9fc3VwYWJhc2VDbGllbnQgPSBjcmVhdGVDbGllbnQodXJsLCBhbm9uS2V5KVxyXG5cdH1cclxuXHRyZXR1cm4gZ2xvYmFsVGhpcy5fX3N1cGFiYXNlQ2xpZW50XHJcbn1cclxuXHJcblxyXG4iXSwibmFtZXMiOlsiY3JlYXRlQ2xpZW50IiwiY3JlYXRlU3VwYWJhc2VDbGllbnQiLCJ1cmwiLCJwcm9jZXNzIiwiZW52IiwiTkVYVF9QVUJMSUNfU1VQQUJBU0VfVVJMIiwiYW5vbktleSIsIk5FWFRfUFVCTElDX1NVUEFCQVNFX0FOT05fS0VZIiwiZ2xvYmFsVGhpcyIsIl9fc3VwYWJhc2VDbGllbnQiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///(rsc)/./lib/supabase.ts\n");

/***/ })

};
;