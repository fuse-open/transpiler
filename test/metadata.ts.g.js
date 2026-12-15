"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
require("reflect-metadata");
var _dec, _dec2, _class, _descriptor;
function _initializerDefineProperty(e, i, r, l) { r && Object.defineProperty(e, i, { enumerable: r.enumerable, configurable: r.configurable, writable: r.writable, value: r.initializer ? r.initializer.call(l) : void 0 }); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(r, t) { for (var o = 0; o < t.length; o++) { var i = t[o]; i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, _toPropertyKey(i.key), i); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _applyDecoratedDescriptor(i, e, r, n, l) { var a = {}; return Object.keys(n).forEach(function (i) { a[i] = n[i]; }), a.enumerable = !!a.enumerable, a.configurable = !!a.configurable, ("value" in a || a.initializer) && (a.writable = !0), a = r.slice().reverse().reduce(function (r, n) { return n(i, e, r) || r; }, a), l && void 0 !== a.initializer && (a.value = a.initializer ? a.initializer.call(l) : void 0, a.initializer = void 0), void 0 === a.initializer ? (Object.defineProperty(i, e, a), null) : a; }
function _initializerWarningHelper(r, e) { throw Error("Decorating class property failed. Please ensure that transform-class-properties is enabled and runs after the decorators transform."); }
var formatMetadataKey = Symbol("format");
function format(formatString) {
  return Reflect.metadata(formatMetadataKey, formatString);
}
function getFormat(target, propertyKey) {
  return Reflect.getMetadata(formatMetadataKey, target, propertyKey);
}
var Greeter = (_dec = format("Hello, %s"), _dec2 = Reflect.metadata("design:type", String), _class = /*#__PURE__*/function () {
  function Greeter(message) {
    _classCallCheck(this, Greeter);
    _initializerDefineProperty(this, "greeting", _descriptor, this);
    this.greeting = message;
  }
  return _createClass(Greeter, [{
    key: "greet",
    value: function greet() {
      var formatString = getFormat(this, "greeting");
      console.log('metadata => ' + formatString);
      return formatString.replace("%s", this.greeting);
    }
  }]);
}(), _descriptor = _applyDecoratedDescriptor(_class.prototype, "greeting", [_dec, _dec2], {
  configurable: true,
  enumerable: true,
  writable: true,
  initializer: null
}), _class);
console.log('Greeting => ' + new Greeter('Pierre').greet());
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6W10sInNvdXJjZXMiOlsibWV0YWRhdGEudHMiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFwicmVmbGVjdC1tZXRhZGF0YVwiO1xuY29uc3QgZm9ybWF0TWV0YWRhdGFLZXkgPSBTeW1ib2woXCJmb3JtYXRcIik7XG5cbmZ1bmN0aW9uIGZvcm1hdChmb3JtYXRTdHJpbmc6IHN0cmluZykge1xuICAgIHJldHVybiBSZWZsZWN0Lm1ldGFkYXRhKGZvcm1hdE1ldGFkYXRhS2V5LCBmb3JtYXRTdHJpbmcpO1xufVxuXG5mdW5jdGlvbiBnZXRGb3JtYXQodGFyZ2V0OiBhbnksIHByb3BlcnR5S2V5OiBzdHJpbmcpIHtcbiAgICByZXR1cm4gUmVmbGVjdC5nZXRNZXRhZGF0YShmb3JtYXRNZXRhZGF0YUtleSwgdGFyZ2V0LCBwcm9wZXJ0eUtleSk7XG59XG5cbmNsYXNzIEdyZWV0ZXIge1xuICAgIEBmb3JtYXQoXCJIZWxsbywgJXNcIilcbiAgICBncmVldGluZzogc3RyaW5nO1xuXG4gICAgY29uc3RydWN0b3IobWVzc2FnZTogc3RyaW5nKSB7XG4gICAgICAgIHRoaXMuZ3JlZXRpbmcgPSBtZXNzYWdlO1xuICAgIH1cblxuICAgIGdyZWV0KCkge1xuICAgICAgICBsZXQgZm9ybWF0U3RyaW5nID0gZ2V0Rm9ybWF0KHRoaXMsIFwiZ3JlZXRpbmdcIik7XG4gICAgICAgIGNvbnNvbGUubG9nKCdtZXRhZGF0YSA9PiAnICsgZm9ybWF0U3RyaW5nKVxuICAgICAgICByZXR1cm4gZm9ybWF0U3RyaW5nLnJlcGxhY2UoXCIlc1wiLCB0aGlzLmdyZWV0aW5nKTtcbiAgICB9XG59XG5cbmNvbnNvbGUubG9nKCdHcmVldGluZyA9PiAnICsgbmV3IEdyZWV0ZXIoJ1BpZXJyZScpLmdyZWV0KCkpXG4iXSwibWFwcGluZ3MiOiI7OztBQUFBO0FBQTBCO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQzFCLElBQU0saUJBQWlCLEdBQUcsTUFBTSxDQUFDLFFBQVEsQ0FBQztBQUUxQyxTQUFTLE1BQU0sQ0FBQyxZQUFvQixFQUFFO0VBQ2xDLE9BQU8sT0FBTyxDQUFDLFFBQVEsQ0FBQyxpQkFBaUIsRUFBRSxZQUFZLENBQUM7QUFDNUQ7QUFFQSxTQUFTLFNBQVMsQ0FBQyxNQUFXLEVBQUUsV0FBbUIsRUFBRTtFQUNqRCxPQUFPLE9BQU8sQ0FBQyxXQUFXLENBQUMsaUJBQWlCLEVBQUUsTUFBTSxFQUFFLFdBQVcsQ0FBQztBQUN0RTtBQUFDLElBRUssT0FBTyxXQUNSLE1BQU0sQ0FBQyxXQUFXLENBQUM7RUFHcEIsaUJBQVksT0FBZSxFQUFFO0lBQUE7SUFBQTtJQUN6QixJQUFJLENBQUMsUUFBUSxHQUFHLE9BQU87RUFDM0I7RUFBQztJQUFBO0lBQUEsT0FFRCxjQUFLLEdBQUc7TUFDSixJQUFJLFlBQVksR0FBRyxTQUFTLENBQUMsSUFBSSxFQUFFLFVBQVUsQ0FBQztNQUM5QyxPQUFPLENBQUMsR0FBRyxDQUFDLGNBQWMsR0FBRyxZQUFZLENBQUM7TUFDMUMsT0FBTyxZQUFZLENBQUMsT0FBTyxDQUFDLElBQUksRUFBRSxJQUFJLENBQUMsUUFBUSxDQUFDO0lBQ3BEO0VBQUM7QUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0FBQUE7QUFHTCxPQUFPLENBQUMsR0FBRyxDQUFDLGNBQWMsR0FBRyxJQUFJLE9BQU8sQ0FBQyxRQUFRLENBQUMsQ0FBQyxLQUFLLENBQUMsQ0FBQyxDQUFDIiwiaWdub3JlTGlzdCI6W119
