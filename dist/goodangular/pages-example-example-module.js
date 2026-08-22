(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["pages-example-example-module"],{

/***/ "SZRB":
/*!*********************************************************!*\
  !*** ./src/app/pages/example/example-routing.module.ts ***!
  \*********************************************************/
/*! exports provided: ExampleRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExampleRoutingModule", function() { return ExampleRoutingModule; });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/router */ "iInd");
/* harmony import */ var _components_wrapper_wrapper_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/wrapper/wrapper.component */ "aoo2");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ "8Y7J");




const routes = [
    {
        path: '',
        component: _components_wrapper_wrapper_component__WEBPACK_IMPORTED_MODULE_1__["WrapperComponent"],
        children: [
            {
                path: 'posts',
                loadChildren: () => Promise.all(/*! import() | features-post-post-module */[__webpack_require__.e("default~auth-auth-module~features-audio-audio-module~features-post-post-module~features-products-pro~f540f532"), __webpack_require__.e("default~auth-auth-module~features-post-post-module~features-products-products-module~pages-default-d~ceb68d19"), __webpack_require__.e("default~features-audio-audio-module~features-home-home-module~features-post-post-module~features-pro~8d2f4734"), __webpack_require__.e("default~auth-auth-module~features-post-post-module~features-products-products-module"), __webpack_require__.e("features-post-post-module")]).then(__webpack_require__.bind(null, /*! ../../features/post/post.module */ "DZG2")).then(m => m.PostModule)
            }
        ]
    }
];
class ExampleRoutingModule {
}
ExampleRoutingModule.ɵfac = function ExampleRoutingModule_Factory(t) { return new (t || ExampleRoutingModule)(); };
ExampleRoutingModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineNgModule"]({ type: ExampleRoutingModule });
ExampleRoutingModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjector"]({ imports: [[_angular_router__WEBPACK_IMPORTED_MODULE_0__["RouterModule"].forChild(routes)], _angular_router__WEBPACK_IMPORTED_MODULE_0__["RouterModule"]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsetNgModuleScope"](ExampleRoutingModule, { imports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__["RouterModule"]], exports: [_angular_router__WEBPACK_IMPORTED_MODULE_0__["RouterModule"]] }); })();


/***/ }),

/***/ "aoo2":
/*!***********************************************************************!*\
  !*** ./src/app/pages/example/components/wrapper/wrapper.component.ts ***!
  \***********************************************************************/
/*! exports provided: WrapperComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "WrapperComponent", function() { return WrapperComponent; });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ "8Y7J");
/* harmony import */ var _shared_app_display_components_dashboard_dashboard_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../shared/app-display/components/dashboard/dashboard.component */ "uU/v");
/* harmony import */ var _shared_app_navigation_components_sidenav_sidenav_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../shared/app-navigation/components/sidenav/sidenav.component */ "D5lv");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ "iInd");




class WrapperComponent {
    constructor() { }
    ngOnInit() {
    }
}
WrapperComponent.ɵfac = function WrapperComponent_Factory(t) { return new (t || WrapperComponent)(); };
WrapperComponent.ɵcmp = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({ type: WrapperComponent, selectors: [["app-wrapper"]], decls: 3, vars: 0, template: function WrapperComponent_Template(rf, ctx) { if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "app-dashboard");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "app-sidenav");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "router-outlet");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    } }, directives: [_shared_app_display_components_dashboard_dashboard_component__WEBPACK_IMPORTED_MODULE_1__["DashboardComponent"], _shared_app_navigation_components_sidenav_sidenav_component__WEBPACK_IMPORTED_MODULE_2__["SidenavComponent"], _angular_router__WEBPACK_IMPORTED_MODULE_3__["RouterOutlet"]], styles: ["\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJ3cmFwcGVyLmNvbXBvbmVudC5jc3MifQ== */"] });


/***/ }),

/***/ "ii24":
/*!*************************************************!*\
  !*** ./src/app/pages/example/example.module.ts ***!
  \*************************************************/
/*! exports provided: ExampleModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExampleModule", function() { return ExampleModule; });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ "SVse");
/* harmony import */ var _example_routing_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./example-routing.module */ "SZRB");
/* harmony import */ var src_app_shared_app_navigation_app_navigation_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/shared/app-navigation/app-navigation.module */ "UYpS");
/* harmony import */ var _components_wrapper_wrapper_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/wrapper/wrapper.component */ "aoo2");
/* harmony import */ var src_app_shared_app_display_app_display_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/shared/app-display/app-display.module */ "Hpbr");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ "8Y7J");






class ExampleModule {
}
ExampleModule.ɵfac = function ExampleModule_Factory(t) { return new (t || ExampleModule)(); };
ExampleModule.ɵmod = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({ type: ExampleModule });
ExampleModule.ɵinj = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjector"]({ imports: [[
            _angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"],
            _example_routing_module__WEBPACK_IMPORTED_MODULE_1__["ExampleRoutingModule"],
            src_app_shared_app_navigation_app_navigation_module__WEBPACK_IMPORTED_MODULE_2__["AppNavigationModule"],
            src_app_shared_app_display_app_display_module__WEBPACK_IMPORTED_MODULE_4__["AppDisplayModule"]
        ]] });
(function () { (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsetNgModuleScope"](ExampleModule, { declarations: [_components_wrapper_wrapper_component__WEBPACK_IMPORTED_MODULE_3__["WrapperComponent"]], imports: [_angular_common__WEBPACK_IMPORTED_MODULE_0__["CommonModule"],
        _example_routing_module__WEBPACK_IMPORTED_MODULE_1__["ExampleRoutingModule"],
        src_app_shared_app_navigation_app_navigation_module__WEBPACK_IMPORTED_MODULE_2__["AppNavigationModule"],
        src_app_shared_app_display_app_display_module__WEBPACK_IMPORTED_MODULE_4__["AppDisplayModule"]] }); })();


/***/ })

}]);
//# sourceMappingURL=pages-example-example-module.js.map