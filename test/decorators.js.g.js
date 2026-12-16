"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _class, _dec, _class2, _dec2, _dec3, _dec4, _class3;
function _applyDecoratedDescriptor(i, e, r, n, l) { var a = {}; return Object.keys(n).forEach(function (i) { a[i] = n[i]; }), a.enumerable = !!a.enumerable, a.configurable = !!a.configurable, ("value" in a || a.initializer) && (a.writable = !0), a = r.slice().reverse().reduce(function (r, n) { return n(i, e, r) || r; }, a), l && void 0 !== a.initializer && (a.value = a.initializer ? a.initializer.call(l) : void 0, a.initializer = void 0), void 0 === a.initializer ? (Object.defineProperty(i, e, a), null) : a; }
function _defineProperties(r, t) { for (var o = 0; o < t.length; o++) { var i = t[o]; i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, _toPropertyKey(i.key), i); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
// https://babeljs.io/docs/en/babel-plugin-proposal-decorators
var MyClass = annotation(_class = /*#__PURE__*/_createClass(function MyClass() {
  _classCallCheck(this, MyClass);
})) || _class;
function annotation(target) {
  target.annotated = true;
}
var MyClass2 = (_dec = isTestable(true), _dec(_class2 = /*#__PURE__*/_createClass(function MyClass2() {
  _classCallCheck(this, MyClass2);
})) || _class2);
function isTestable(value) {
  return function decorator(target) {
    target.isTestable = value;
  };
}
var C = (_dec2 = enumerable(false), _dec3 = Reflect.metadata("design:type", Function), _dec4 = Reflect.metadata("design:paramtypes", []), _class3 = /*#__PURE__*/function () {
  function C() {
    _classCallCheck(this, C);
  }
  return _createClass(C, [{
    key: "method",
    value: function method() {}
  }]);
}(), _applyDecoratedDescriptor(_class3.prototype, "method", [_dec2, _dec3, _dec4], Object.getOwnPropertyDescriptor(_class3.prototype, "method"), _class3.prototype), _class3);
function enumerable(value) {
  return function (target, key, descriptor) {
    descriptor.enumerable = value;
    return descriptor;
  };
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6W10sInNvdXJjZXMiOlsiZGVjb3JhdG9ycy5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvLyBodHRwczovL2JhYmVsanMuaW8vZG9jcy9lbi9iYWJlbC1wbHVnaW4tcHJvcG9zYWwtZGVjb3JhdG9yc1xuXG5AYW5ub3RhdGlvblxuY2xhc3MgTXlDbGFzcyB7IH1cblxuZnVuY3Rpb24gYW5ub3RhdGlvbih0YXJnZXQpIHtcbiAgIHRhcmdldC5hbm5vdGF0ZWQgPSB0cnVlO1xufVxuXG5AaXNUZXN0YWJsZSh0cnVlKVxuY2xhc3MgTXlDbGFzczIgeyB9XG5cbmZ1bmN0aW9uIGlzVGVzdGFibGUodmFsdWUpIHtcbiAgIHJldHVybiBmdW5jdGlvbiBkZWNvcmF0b3IodGFyZ2V0KSB7XG4gICAgICB0YXJnZXQuaXNUZXN0YWJsZSA9IHZhbHVlO1xuICAgfVxufVxuXG5jbGFzcyBDIHtcbiAgQGVudW1lcmFibGUoZmFsc2UpXG4gIG1ldGhvZCgpIHsgfVxufVxuXG5mdW5jdGlvbiBlbnVtZXJhYmxlKHZhbHVlKSB7XG4gIHJldHVybiBmdW5jdGlvbiAodGFyZ2V0LCBrZXksIGRlc2NyaXB0b3IpIHtcbiAgICAgZGVzY3JpcHRvci5lbnVtZXJhYmxlID0gdmFsdWU7XG4gICAgIHJldHVybiBkZXNjcmlwdG9yO1xuICB9XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7QUFBQTtBQUFBLElBR00sT0FBTyxHQURaLFVBQVU7RUFBQTtBQUFBO0FBR1gsU0FBUyxVQUFVLENBQUMsTUFBTSxFQUFFO0VBQ3pCLE1BQU0sQ0FBQyxTQUFTLEdBQUcsSUFBSTtBQUMxQjtBQUFDLElBR0ssUUFBUSxXQURiLFVBQVUsQ0FBQyxJQUFJLENBQUM7RUFBQTtBQUFBO0FBR2pCLFNBQVMsVUFBVSxDQUFDLEtBQUssRUFBRTtFQUN4QixPQUFPLFNBQVMsU0FBUyxDQUFDLE1BQU0sRUFBRTtJQUMvQixNQUFNLENBQUMsVUFBVSxHQUFHLEtBQUs7RUFDNUIsQ0FBQztBQUNKO0FBQUMsSUFFSyxDQUFDLFlBQ0osVUFBVSxDQUFDLEtBQUssQ0FBQztFQUFBO0lBQUE7RUFBQTtFQUFBO0lBQUE7SUFBQSxPQUFsQixTQUNBLE1BQU0sR0FBRyxDQUFFO0VBQUM7QUFBQTtBQUdkLFNBQVMsVUFBVSxDQUFDLEtBQUssRUFBRTtFQUN6QixPQUFPLFVBQVUsTUFBTSxFQUFFLEdBQUcsRUFBRSxVQUFVLEVBQUU7SUFDdkMsVUFBVSxDQUFDLFVBQVUsR0FBRyxLQUFLO0lBQzdCLE9BQU8sVUFBVTtFQUNwQixDQUFDO0FBQ0giLCJpZ25vcmVMaXN0IjpbXX0=
