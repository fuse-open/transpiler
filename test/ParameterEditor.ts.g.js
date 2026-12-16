"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _Dropdown = _interopRequireDefault(require("../controls/Dropdown"));
var _App = _interopRequireDefault(require("Native/App"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(a, o) { if (!{}.isPrototypeOf.call(o.prototype, a)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(r, t) { for (var o = 0; o < t.length; o++) { var i = t[o]; i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, _toPropertyKey(i.key), i); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
var ParametersEditor = exports["default"] = /*#__PURE__*/function () {
  function ParametersEditor() {
    _classCallCheck(this, ParametersEditor);
    _defineProperty(this, "haveSelected", false);
    _defineProperty(this, "developer", false);
    _defineProperty(this, "visible", false);
    _defineProperty(this, "sections", []);
    _defineProperty(this, "parameters", []);
    _defineProperty(this, "mappedSections", {});
  }
  return _createClass(ParametersEditor, [{
    key: "open",
    value: function open() {
      this.filterMenu();
      this.visible = true;
    }
  }, {
    key: "close",
    value: function close() {
      this.visible = false;
    }
  }, {
    key: "clear",
    value: function clear() {
      this.sections.length = 0;
      this.parameters.length = 0;
      this.mappedSections = {};
    }
  }, {
    key: "addSection",
    value: function addSection(name) {
      var section = new MenuSection(this, name);
      this.sections.push(section);
      this.mappedSections[name] = section;
      return section;
    }
  }, {
    key: "filterMenu",
    value: function filterMenu(developer) {
      if (developer === undefined) developer = this.developer;
      for (var i = 0; i < this.sections.length; i++) {
        this.sections[i].visible = false;
        for (var j = 0; j < this.sections[i].parameters.length; j++) {
          this.sections[i].parameters[j].visible = !this.sections[i].parameters[j].developer || developer;
          if (this.sections[i].parameters[j].visible) this.sections[i].visible = true;
        }
      }
      if (!this.haveSelected) {
        for (var j = 0; j < this.sections.length; j++) {
          if (this.sections[j].visible) {
            this.onSelected(this.sections[j]);
            return;
          }
        }
      } else if (!developer) {
        for (var i = 0; i < this.sections.length; i++) {
          if (this.sections[i].selected && !this.sections[i].visible) {
            for (var j = 0; j < this.sections.length; j++) {
              if (this.sections[j].visible) {
                this.onSelected(this.sections[j]);
                return;
              }
            }
          }
        }
      }
    }
  }, {
    key: "onSelected",
    value: function onSelected(arg) {
      this.parameters = arg.parameters;
      this.haveSelected = true;
      for (var i = 0; i < this.sections.length; i++) this.sections[i].selected = this.sections[i] === arg;
      _App["default"].queryEntityParameters(arg.name);
    }
  }, {
    key: "developerChanged",
    value: function developerChanged(arg) {
      this.filterMenu(arg.value);
    }
  }, {
    key: "onEntityParameter",
    value: function onEntityParameter(section, parameter, value) {
      if (!this.mappedSections[section] || !this.mappedSections[section].mappedParameters[parameter]) return;
      this.mappedSections[section].mappedParameters[parameter].resetValue(value);
    }
  }]);
}();
// Dynamic menu parameters
var MenuParameter = /*#__PURE__*/function () {
  function MenuParameter(section, name, type, visibility, defaultValue, dropdownValues, units) {
    var _this = this;
    _classCallCheck(this, MenuParameter);
    _defineProperty(this, "section", void 0);
    _defineProperty(this, "key", void 0);
    _defineProperty(this, "developer", void 0);
    _defineProperty(this, "name", void 0);
    _defineProperty(this, "units", void 0);
    _defineProperty(this, "type", void 0);
    _defineProperty(this, "dropdown", void 0);
    _defineProperty(this, "value", void 0);
    _defineProperty(this, "oldValue", void 0);
    _defineProperty(this, "dirty", void 0);
    _defineProperty(this, "even", void 0);
    _defineProperty(this, "visible", void 0);
    this.section = section;
    this.key = name;
    this.developer = visibility == "developer";
    this.name = name;
    this.units = units;
    if (dropdownValues) {
      this.type = "dropdown";
      this.dropdown = new _Dropdown["default"](function (value) {
        if (_this.value === value.name) return;
        _this.value = value.name;
        _this.valueChanged({
          value: value.name
        });
      });
      var array = dropdownValues.split(",");
      for (var i = 0; i < array.length; i++) {
        var item = {
          name: array[i].trim()
        };
        this.dropdown.items.push(item);
      }
    } else if (type == "real") {
      this.type = "decimal";
    } else if (type == "integer") {
      this.type = "integer";
    } else if (type == "boolean") {
      this.type = "switch";
    } else {
      // list:real || matrix || list:integer || ...
      this.type = "text";
    }
    this.resetValue(defaultValue);
  }
  return _createClass(MenuParameter, [{
    key: "resetValue",
    value: function resetValue(value) {
      if (this.type == "switch") this.value = value == "1" || value && value.toLowerCase() == "true";else this.value = value;
      if (this.type == "dropdown") for (var i = 0; i < this.dropdown.items.length; i++) if (this.dropdown.items[i].name == this.value) this.dropdown.select(this.dropdown.items[i]);
      this.oldValue = this.value;
      //console.log("reset " + this.section.name + "/" + this.key + " = " + this.value);
    }
  }, {
    key: "valueChanged",
    value: function valueChanged(arg) {
      // Defer applying text or number values to DUNE until focusLost(),
      // avoiding sending new values every time a new character is typed.
      if (this.type == "text" || this.type == "number") this.dirty = true;else this.applyValue(arg.value);
    }
  }, {
    key: "focusLost",
    value: function focusLost() {
      if (this.dirty) this.applyValue(this.value);
    }
  }, {
    key: "applyValue",
    value: function applyValue(value) {
      this.dirty = false;
      if (this.oldValue == value) return;
      this.oldValue = value;
      //console.log("apply " + this.section.name + "/" + this.key + " = " + value);
      _App["default"].setEntityParameter(this.section.name, this.key, value);
    }
  }]);
}();
var MenuSection = /*#__PURE__*/function () {
  function MenuSection(editor, name) {
    _classCallCheck(this, MenuSection);
    _defineProperty(this, "editor", void 0);
    _defineProperty(this, "name", void 0);
    _defineProperty(this, "visible", true);
    _defineProperty(this, "selected", false);
    _defineProperty(this, "parameters", []);
    _defineProperty(this, "mappedParameters", {});
    this.editor = editor;
    this.name = name;
  }
  return _createClass(MenuSection, [{
    key: "addParameter",
    value: function addParameter(name, type, visibility, defaultValue, dropdownValues, units) {
      var parameter = new MenuParameter(this, name, type, visibility, defaultValue, dropdownValues, units);
      this.parameters.push(parameter);
      this.mappedParameters[name] = parameter;
      parameter.even = this.parameters.length % 2 == 0;
      return parameter;
    }
  }, {
    key: "onSelect",
    value: function onSelect() {
      this.editor.onSelected(this);
    }
  }]);
}();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJOYXRpdmVBcHAiLCJEcm9wZG93biJdLCJzb3VyY2VzIjpbIlBhcmFtZXRlckVkaXRvci50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgRHJvcGRvd24gZnJvbSBcIi4uL2NvbnRyb2xzL0Ryb3Bkb3duXCI7XG5pbXBvcnQgTmF0aXZlQXBwIGZyb20gXCJOYXRpdmUvQXBwXCI7XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIFBhcmFtZXRlcnNFZGl0b3Ige1xuICAgIGhhdmVTZWxlY3RlZDogYm9vbGVhbiA9IGZhbHNlO1xuICAgIGRldmVsb3BlcjogYm9vbGVhbiA9IGZhbHNlO1xuICAgIHZpc2libGU6IGJvb2xlYW4gPSBmYWxzZTtcbiAgICBzZWN0aW9uczogTWVudVNlY3Rpb25bXSA9IFtdO1xuICAgIHBhcmFtZXRlcnM6IE1lbnVQYXJhbWV0ZXJbXSA9IFtdO1xuICAgIG1hcHBlZFNlY3Rpb25zOiB7fSA9IHt9O1xuXG4gICAgb3BlbigpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5maWx0ZXJNZW51KCk7XG4gICAgICAgIHRoaXMudmlzaWJsZSA9IHRydWU7XG4gICAgfVxuXG4gICAgY2xvc2UoKTogdm9pZCB7XG4gICAgICAgIHRoaXMudmlzaWJsZSA9IGZhbHNlO1xuICAgIH1cblxuICAgIGNsZWFyKCk6IHZvaWQge1xuICAgICAgICB0aGlzLnNlY3Rpb25zLmxlbmd0aCA9IDA7XG4gICAgICAgIHRoaXMucGFyYW1ldGVycy5sZW5ndGggPSAwO1xuICAgICAgICB0aGlzLm1hcHBlZFNlY3Rpb25zID0ge307XG4gICAgfVxuXG4gICAgYWRkU2VjdGlvbihuYW1lOiBzdHJpbmcpOiBNZW51U2VjdGlvbiB7XG4gICAgICAgIHZhciBzZWN0aW9uID0gbmV3IE1lbnVTZWN0aW9uKHRoaXMsIG5hbWUpO1xuICAgICAgICB0aGlzLnNlY3Rpb25zLnB1c2goc2VjdGlvbik7XG4gICAgICAgIHRoaXMubWFwcGVkU2VjdGlvbnNbbmFtZV0gPSBzZWN0aW9uO1xuICAgICAgICByZXR1cm4gc2VjdGlvbjtcbiAgICB9XG5cbiAgICBmaWx0ZXJNZW51KGRldmVsb3Blcj86IGJvb2xlYW4pOiB2b2lkIHtcbiAgICAgICAgaWYgKGRldmVsb3BlciA9PT0gdW5kZWZpbmVkKVxuICAgICAgICAgICAgZGV2ZWxvcGVyID0gdGhpcy5kZXZlbG9wZXI7XG5cbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCB0aGlzLnNlY3Rpb25zLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgICAgICB0aGlzLnNlY3Rpb25zW2ldLnZpc2libGUgPSBmYWxzZTtcblxuICAgICAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCB0aGlzLnNlY3Rpb25zW2ldLnBhcmFtZXRlcnMubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgICAgICB0aGlzLnNlY3Rpb25zW2ldLnBhcmFtZXRlcnNbal0udmlzaWJsZSA9ICF0aGlzLnNlY3Rpb25zW2ldLnBhcmFtZXRlcnNbal0uZGV2ZWxvcGVyIHx8IGRldmVsb3BlcjtcbiAgICAgICAgICAgICAgICBcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5zZWN0aW9uc1tpXS5wYXJhbWV0ZXJzW2pdLnZpc2libGUpXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuc2VjdGlvbnNbaV0udmlzaWJsZSA9IHRydWU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoIXRoaXMuaGF2ZVNlbGVjdGVkKSB7XG4gICAgICAgICAgICBmb3IgKHZhciBqID0gMDsgaiA8IHRoaXMuc2VjdGlvbnMubGVuZ3RoOyBqKyspIHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5zZWN0aW9uc1tqXS52aXNpYmxlKSB7XG4gICAgICAgICAgICAgICAgICAgIHRoaXMub25TZWxlY3RlZCh0aGlzLnNlY3Rpb25zW2pdKTtcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmICghZGV2ZWxvcGVyKSB7XG4gICAgICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHRoaXMuc2VjdGlvbnMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5zZWN0aW9uc1tpXS5zZWxlY3RlZCAmJiAhdGhpcy5zZWN0aW9uc1tpXS52aXNpYmxlKSB7XG4gICAgICAgICAgICAgICAgICAgIGZvciAodmFyIGogPSAwOyBqIDwgdGhpcy5zZWN0aW9ucy5sZW5ndGg7IGorKykge1xuICAgICAgICAgICAgICAgICAgICAgICAgaWYgKHRoaXMuc2VjdGlvbnNbal0udmlzaWJsZSkge1xuICAgICAgICAgICAgICAgICAgICAgICAgICAgIHRoaXMub25TZWxlY3RlZCh0aGlzLnNlY3Rpb25zW2pdKTtcbiAgICAgICAgICAgICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBvblNlbGVjdGVkKGFyZzogTWVudVNlY3Rpb24pOiB2b2lkIHtcbiAgICAgICAgdGhpcy5wYXJhbWV0ZXJzID0gYXJnLnBhcmFtZXRlcnM7XG4gICAgICAgIHRoaXMuaGF2ZVNlbGVjdGVkID0gdHJ1ZTtcblxuICAgICAgICBmb3IgKHZhciBpID0gMDsgaSA8IHRoaXMuc2VjdGlvbnMubGVuZ3RoOyBpKyspXG4gICAgICAgICAgICB0aGlzLnNlY3Rpb25zW2ldLnNlbGVjdGVkID0gdGhpcy5zZWN0aW9uc1tpXSA9PT0gYXJnO1xuXG4gICAgICAgIE5hdGl2ZUFwcC5xdWVyeUVudGl0eVBhcmFtZXRlcnMoYXJnLm5hbWUpO1xuICAgIH1cblxuICAgIGRldmVsb3BlckNoYW5nZWQoYXJnOiBhbnkpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5maWx0ZXJNZW51KGFyZy52YWx1ZSk7XG4gICAgfVxuXG4gICAgb25FbnRpdHlQYXJhbWV0ZXIoc2VjdGlvbjogc3RyaW5nLCBwYXJhbWV0ZXI6IHN0cmluZywgdmFsdWU6IHN0cmluZyk6IHZvaWQge1xuICAgICAgICBpZiAoIXRoaXMubWFwcGVkU2VjdGlvbnNbc2VjdGlvbl0gfHxcbiAgICAgICAgICAgICF0aGlzLm1hcHBlZFNlY3Rpb25zW3NlY3Rpb25dLm1hcHBlZFBhcmFtZXRlcnNbcGFyYW1ldGVyXSlcbiAgICAgICAgICAgIHJldHVybjtcblxuICAgICAgICB0aGlzLm1hcHBlZFNlY3Rpb25zW3NlY3Rpb25dLm1hcHBlZFBhcmFtZXRlcnNbcGFyYW1ldGVyXS5yZXNldFZhbHVlKHZhbHVlKTtcbiAgICB9XG59XG5cbnR5cGUgVmFsdWUgPSBzdHJpbmcgfCBib29sZWFuO1xuXG5pbnRlcmZhY2UgRGF0YSB7XG4gICAgdmFsdWU6IFZhbHVlO1xufVxuXG5pbnRlcmZhY2UgSXRlbSB7XG4gICAgbmFtZTogc3RyaW5nO1xufVxuXG4vLyBEeW5hbWljIG1lbnUgcGFyYW1ldGVyc1xuY2xhc3MgTWVudVBhcmFtZXRlciB7XG4gICAgc2VjdGlvbjogTWVudVNlY3Rpb247XG4gICAga2V5OiBzdHJpbmc7XG4gICAgZGV2ZWxvcGVyOiBib29sZWFuO1xuICAgIG5hbWU6IHN0cmluZztcbiAgICB1bml0czogc3RyaW5nO1xuICAgIHR5cGU6IHN0cmluZztcbiAgICBkcm9wZG93bjogRHJvcGRvd248SXRlbT47XG4gICAgdmFsdWU6IFZhbHVlO1xuICAgIG9sZFZhbHVlOiBWYWx1ZTtcbiAgICBkaXJ0eTogYm9vbGVhbjtcbiAgICBldmVuOiBib29sZWFuO1xuICAgIHZpc2libGU6IGJvb2xlYW47XG5cbiAgICBjb25zdHJ1Y3RvcihzZWN0aW9uOiBNZW51U2VjdGlvbiwgbmFtZTogc3RyaW5nLCB0eXBlOiBzdHJpbmcsIHZpc2liaWxpdHk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBzdHJpbmcsIGRyb3Bkb3duVmFsdWVzOiBzdHJpbmcsIHVuaXRzOiBzdHJpbmcpIHtcbiAgICAgICAgdGhpcy5zZWN0aW9uID0gc2VjdGlvbjtcbiAgICAgICAgdGhpcy5rZXkgPSBuYW1lO1xuICAgICAgICB0aGlzLmRldmVsb3BlciA9IHZpc2liaWxpdHkgPT0gXCJkZXZlbG9wZXJcIjtcbiAgICAgICAgdGhpcy5uYW1lID0gbmFtZTtcbiAgICAgICAgdGhpcy51bml0cyA9IHVuaXRzO1xuXG4gICAgICAgIGlmIChkcm9wZG93blZhbHVlcykge1xuICAgICAgICAgICAgdGhpcy50eXBlID0gXCJkcm9wZG93blwiO1xuICAgICAgICAgICAgdGhpcy5kcm9wZG93biA9IG5ldyBEcm9wZG93bigodmFsdWU6IEl0ZW0pID0+IHtcbiAgICAgICAgICAgICAgICBpZiAodGhpcy52YWx1ZSA9PT0gdmFsdWUubmFtZSlcbiAgICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuXG4gICAgICAgICAgICAgICAgdGhpcy52YWx1ZSA9IHZhbHVlLm5hbWU7XG4gICAgICAgICAgICAgICAgdGhpcy52YWx1ZUNoYW5nZWQoe3ZhbHVlOiB2YWx1ZS5uYW1lfSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHZhciBhcnJheSA9IGRyb3Bkb3duVmFsdWVzLnNwbGl0KFwiLFwiKTtcblxuICAgICAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBhcnJheS5sZW5ndGg7IGkrKykge1xuICAgICAgICAgICAgICAgIHZhciBpdGVtID0ge25hbWU6IGFycmF5W2ldLnRyaW0oKX07XG4gICAgICAgICAgICAgICAgdGhpcy5kcm9wZG93bi5pdGVtcy5wdXNoKGl0ZW0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHR5cGUgPT0gXCJyZWFsXCIpIHtcbiAgICAgICAgICAgIHRoaXMudHlwZSA9IFwiZGVjaW1hbFwiO1xuICAgICAgICB9IGVsc2UgaWYgKHR5cGUgPT0gXCJpbnRlZ2VyXCIpIHtcbiAgICAgICAgICAgIHRoaXMudHlwZSA9IFwiaW50ZWdlclwiO1xuICAgICAgICB9IGVsc2UgaWYgKHR5cGUgPT0gXCJib29sZWFuXCIpIHtcbiAgICAgICAgICAgIHRoaXMudHlwZSA9IFwic3dpdGNoXCI7XG4gICAgICAgIH0gZWxzZSB7IC8vIGxpc3Q6cmVhbCB8fCBtYXRyaXggfHwgbGlzdDppbnRlZ2VyIHx8IC4uLlxuICAgICAgICAgICAgdGhpcy50eXBlID0gXCJ0ZXh0XCI7XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLnJlc2V0VmFsdWUoZGVmYXVsdFZhbHVlKTtcbiAgICB9XG5cbiAgICByZXNldFZhbHVlKHZhbHVlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICAgICAgaWYgKHRoaXMudHlwZSA9PSBcInN3aXRjaFwiKVxuICAgICAgICAgICAgdGhpcy52YWx1ZSA9IHZhbHVlID09IFwiMVwiIHx8IHZhbHVlICYmIHZhbHVlLnRvTG93ZXJDYXNlKCkgPT0gXCJ0cnVlXCI7XG4gICAgICAgIGVsc2VcbiAgICAgICAgICAgIHRoaXMudmFsdWUgPSB2YWx1ZTtcblxuICAgICAgICBpZiAodGhpcy50eXBlID09IFwiZHJvcGRvd25cIilcbiAgICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgdGhpcy5kcm9wZG93bi5pdGVtcy5sZW5ndGg7IGkrKylcbiAgICAgICAgICAgICAgICBpZiAodGhpcy5kcm9wZG93bi5pdGVtc1tpXS5uYW1lID09IHRoaXMudmFsdWUpXG4gICAgICAgICAgICAgICAgICAgIHRoaXMuZHJvcGRvd24uc2VsZWN0KHRoaXMuZHJvcGRvd24uaXRlbXNbaV0pO1xuXG4gICAgICAgIHRoaXMub2xkVmFsdWUgPSB0aGlzLnZhbHVlO1xuICAgICAgICAvL2NvbnNvbGUubG9nKFwicmVzZXQgXCIgKyB0aGlzLnNlY3Rpb24ubmFtZSArIFwiL1wiICsgdGhpcy5rZXkgKyBcIiA9IFwiICsgdGhpcy52YWx1ZSk7XG4gICAgfVxuXG4gICAgdmFsdWVDaGFuZ2VkKGFyZzogRGF0YSk6IHZvaWQge1xuICAgICAgICAvLyBEZWZlciBhcHBseWluZyB0ZXh0IG9yIG51bWJlciB2YWx1ZXMgdG8gRFVORSB1bnRpbCBmb2N1c0xvc3QoKSxcbiAgICAgICAgLy8gYXZvaWRpbmcgc2VuZGluZyBuZXcgdmFsdWVzIGV2ZXJ5IHRpbWUgYSBuZXcgY2hhcmFjdGVyIGlzIHR5cGVkLlxuICAgICAgICBpZiAodGhpcy50eXBlID09IFwidGV4dFwiIHx8IHRoaXMudHlwZSA9PSBcIm51bWJlclwiKVxuICAgICAgICAgICAgdGhpcy5kaXJ0eSA9IHRydWU7XG4gICAgICAgIGVsc2VcbiAgICAgICAgICAgIHRoaXMuYXBwbHlWYWx1ZShhcmcudmFsdWUpO1xuICAgIH1cblxuICAgIGZvY3VzTG9zdCgpOiB2b2lkIHtcbiAgICAgICAgaWYgKHRoaXMuZGlydHkpXG4gICAgICAgICAgICB0aGlzLmFwcGx5VmFsdWUodGhpcy52YWx1ZSk7XG4gICAgfVxuXG4gICAgYXBwbHlWYWx1ZSh2YWx1ZTogVmFsdWUpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5kaXJ0eSA9IGZhbHNlO1xuXG4gICAgICAgIGlmICh0aGlzLm9sZFZhbHVlID09IHZhbHVlKVxuICAgICAgICAgICAgcmV0dXJuO1xuXG4gICAgICAgIHRoaXMub2xkVmFsdWUgPSB2YWx1ZTtcbiAgICAgICAgLy9jb25zb2xlLmxvZyhcImFwcGx5IFwiICsgdGhpcy5zZWN0aW9uLm5hbWUgKyBcIi9cIiArIHRoaXMua2V5ICsgXCIgPSBcIiArIHZhbHVlKTtcbiAgICAgICAgTmF0aXZlQXBwLnNldEVudGl0eVBhcmFtZXRlcih0aGlzLnNlY3Rpb24ubmFtZSwgdGhpcy5rZXksIHZhbHVlKTtcbiAgICB9XG59XG5cbmNsYXNzIE1lbnVTZWN0aW9uIHtcbiAgICBlZGl0b3I6IFBhcmFtZXRlcnNFZGl0b3I7XG4gICAgbmFtZTogc3RyaW5nO1xuICAgIHZpc2libGU6IGJvb2xlYW4gPSB0cnVlO1xuICAgIHNlbGVjdGVkOiBib29sZWFuID0gZmFsc2U7XG4gICAgcGFyYW1ldGVyczogTWVudVBhcmFtZXRlcltdID0gW107XG4gICAgbWFwcGVkUGFyYW1ldGVyczoge30gPSB7fTtcblxuICAgIGNvbnN0cnVjdG9yKGVkaXRvcjogUGFyYW1ldGVyc0VkaXRvciwgbmFtZTogc3RyaW5nKSB7XG4gICAgICAgIHRoaXMuZWRpdG9yID0gZWRpdG9yO1xuICAgICAgICB0aGlzLm5hbWUgPSBuYW1lO1xuICAgIH1cblxuICAgIGFkZFBhcmFtZXRlcihuYW1lOiBzdHJpbmcsIHR5cGU6IHN0cmluZywgdmlzaWJpbGl0eTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IHN0cmluZywgZHJvcGRvd25WYWx1ZXM6IHN0cmluZywgdW5pdHM6IHN0cmluZyk6IE1lbnVQYXJhbWV0ZXIge1xuICAgICAgICB2YXIgcGFyYW1ldGVyID0gbmV3IE1lbnVQYXJhbWV0ZXIodGhpcywgbmFtZSwgdHlwZSwgdmlzaWJpbGl0eSwgZGVmYXVsdFZhbHVlLCBkcm9wZG93blZhbHVlcywgdW5pdHMpO1xuICAgICAgICB0aGlzLnBhcmFtZXRlcnMucHVzaChwYXJhbWV0ZXIpO1xuICAgICAgICB0aGlzLm1hcHBlZFBhcmFtZXRlcnNbbmFtZV0gPSBwYXJhbWV0ZXI7XG4gICAgICAgIHBhcmFtZXRlci5ldmVuID0gdGhpcy5wYXJhbWV0ZXJzLmxlbmd0aCAlIDIgPT0gMDtcbiAgICAgICAgcmV0dXJuIHBhcmFtZXRlcjtcbiAgICB9XG5cbiAgICBvblNlbGVjdCgpOiB2b2lkIHtcbiAgICAgICAgdGhpcy5lZGl0b3Iub25TZWxlY3RlZCh0aGlzKTtcbiAgICB9XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7OztBQUFBO0FBQ0E7QUFBbUM7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLElBRWQsZ0JBQWdCO0VBQUE7SUFBQTtJQUFBLHNDQUNULEtBQUs7SUFBQSxtQ0FDUixLQUFLO0lBQUEsaUNBQ1AsS0FBSztJQUFBLGtDQUNFLEVBQUU7SUFBQSxvQ0FDRSxFQUFFO0lBQUEsd0NBQ1gsQ0FBQyxDQUFDO0VBQUE7RUFBQTtJQUFBO0lBQUEsT0FFdkIsYUFBSSxHQUFTO01BQ1QsSUFBSSxDQUFDLFVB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SyxHQUFHLElBQUksQ0FBQyxLQUVsQixJQUFJLENBQUMsVUFBVSxDQUFDLEdBQUcsQ0FBQyxLQUFLLENBQUM7SUFDbEM7RUFBQztJQUFBO0lBQUEsT0FFRCxrQkFBUyxHQUFTO01BQ2QsSUFBSSxJQUFJLENBQUMsS0FBSyxFQUNWLElBQUksQ0FBQyxVQUFVLENBQUMsSUFBSSxDQUFDLEtBQUssQ0FBQztJQUNuQztFQUFDO0lBQUE7SUFBQSxPQUVELG1CQUFVLENBQUMsS0FBWSxFQUFRO01BQzNCLElBQUksQ0FBQyxLQUFLLEdBQUcsS0FBSztNQUVsQixJQUFJLElBQUksQ0FBQyxRQUFRLElBQUksS0FBSyxFQUN0QjtNQUVKLElBQUksQ0FBQyxRQUFRLEdBQUcsS0FBSztNQUNyQjtNQUNBRCxlQUFTLENBQUMsa0JBQWtCLENBQUMsSUFBSSxDQUFDLE9BQU8sQ0FBQyxJQUFJLEVBQUUsSUFBSSxDQUFDLEdBQUcsRUFBRSxLQUFLLENBQUM7SUFDcEU7RUFBQztBQUFBO0FBQUEsSUFHQyxXQUFXO0VBUWIscUJBQVksTUFBd0IsRUFBRSxJQUFZLEVBQUU7SUFBQTtJQUFBO0lBQUE7SUFBQSxpQ0FMakMsSUFBSTtJQUFBLGtDQUNILEtBQUs7SUFBQSxvQ0FDSyxFQUFFO0lBQUEsMENBQ1QsQ0FBQyxDQUFDO0lBR3JCLElBQUksQ0FBQyxNQUFNLEdBQUcsTUFBTTtJQUNwQixJQUFJLENBQUMsSUFBSSxHQUFHLElBQUk7RUFDcEI7RUFBQztJQUFBO0lBQUEsT0FFRCxxQkFBWSxDQUFDLElBQVksRUFBRSxJQUFZLEVBQUUsVUFBa0IsRUFBRSxZQUFvQixFQUFFLGNBQXNCLEVBQUUsS0FBYSxFQUFpQjtNQUNySSxJQUFJLFNBQVMsR0FBRyxJQUFJLGFBQWEsQ0FBQyxJQUFJLEVBQUUsSUFBSSxFQUFFLElBQUksRUFBRSxVQUFVLEVBQUUsWUFBWSxFQUFFLGNBQWMsRUFBRSxLQUFLLENBQUM7TUFDcEcsSUFBSSxDQUFDLFVBQVUsQ0FBQyxJQUFJLENBQUMsU0FBUyxDQUFDO01BQy9CLElBQUksQ0FBQyxnQkFBZ0IsQ0FBQyxJQUFJLENBQUMsR0FBRyxTQUFTO01BQ3ZDLFNBQVMsQ0FBQyxJQUFJLEdBQUcsSUFBSSxDQUFDLFVBQVUsQ0FBQyxNQUFNLEdBQUcsQ0FBQyxJQUFJLENBQUM7TUFDaEQsT0FBTyxTQUFTO0lBQ3BCO0VBQUM7SUFBQTtJQUFBLE9BRUQsaUJBQVEsR0FBUztNQUNiLElBQUksQ0FBQyxNQUFNLENBQUMsVUFBVSxDQUFDLElBQUksQ0FBQztJQUNoQztFQUFDO0FBQUEiLCJpZ25vcmVMaXN0IjpbXX0=
