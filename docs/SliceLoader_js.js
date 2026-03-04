"use strict";
/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(self["webpackChunkwebpack_preload_demo"] = self["webpackChunkwebpack_preload_demo"] || []).push([["SliceLoader_js"],{

/***/ "./SliceLoader.js"
/*!************************!*\
  !*** ./SliceLoader.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   MySlices: () => (/* binding */ MySlices)\n/* harmony export */ });\nconst MySlices = {\n  fooBar: {\n    // NOTE: We define this, but we will NEVER call it in this demo.\n    preloadImport: () => __webpack_require__.e(/*! import() */ \"BigSlice_js\").then(__webpack_require__.bind(__webpack_require__, /*! ./BigSlice.js */ \"./BigSlice.js\")),\n  }\n};\nconsole.log(\"✅ Parent Chunk (SliceLoader) loaded.\");\n\n\n//# sourceURL=webpack://webpack-preload-demo/./SliceLoader.js?\n}");

/***/ }

}]);