"use strict";

var _obj$foo, _obj$qux, _obj$foo$bar, _obj$foo2;
// https://babeljs.io/docs/en/babel-plugin-proposal-optional-chaining

var obj = {
  foo: {
    bar: {
      baz: 42
    }
  }
};
var baz = obj === null || obj === void 0 || (_obj$foo = obj.foo) === null || _obj$foo === void 0 || (_obj$foo = _obj$foo.bar) === null || _obj$foo === void 0 ? void 0 : _obj$foo.baz; // 42

var safe = obj === null || obj === void 0 || (_obj$qux = obj.qux) === null || _obj$qux === void 0 ? void 0 : _obj$qux.baz; // undefined

// Optional chaining and normal chaining can be intermixed
obj === null || obj === void 0 || (_obj$foo$bar = obj.foo.bar) === null || _obj$foo$bar === void 0 || _obj$foo$bar.baz; // Only access `foo` if `obj` exists, and `baz` if
// `bar` exists

// Example usage with bracket notation:
obj === null || obj === void 0 || (_obj$foo2 = obj['foo']) === null || _obj$foo2 === void 0 || (_obj$foo2 = _obj$foo2.bar) === null || _obj$foo2 === void 0 ? void 0 : _obj$foo2.baz; // 42
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6W10sInNvdXJjZXMiOlsiY2hhaW5pbmcuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gaHR0cHM6Ly9iYWJlbGpzLmlvL2RvY3MvZW4vYmFiZWwtcGx1Z2luLXByb3Bvc2FsLW9wdGlvbmFsLWNoYWluaW5nXG5cbmNvbnN0IG9iaiA9IHtcbiAgICBmb286IHtcbiAgICAgICAgYmFyOiB7XG4gICAgICAgICAgICBiYXo6IDQyLFxuICAgICAgICB9LFxuICAgIH0sXG59O1xuXG5jb25zdCBiYXogPSBvYmo/LmZvbz8uYmFyPy5iYXo7IC8vIDQyXG5cbmNvbnN0IHNhZmUgPSBvYmo/LnF1eD8uYmF6OyAvLyB1bmRlZmluZWRcblxuLy8gT3B0aW9uYWwgY2hhaW5pbmcgYW5kIG5vcm1hbCBjaGFpbmluZyBjYW4gYmUgaW50ZXJtaXhlZFxub2JqPy5mb28uYmFyPy5iYXo7IC8vIE9ubHkgYWNjZXNzIGBmb29gIGlmIGBvYmpgIGV4aXN0cywgYW5kIGBiYXpgIGlmXG4vLyBgYmFyYCBleGlzdHNcblxuLy8gRXhhbXBsZSB1c2FnZSB3aXRoIGJyYWNrZXQgbm90YXRpb246XG5vYmo/LlsnZm9vJ10/LmJhcj8uYmF6IC8vIDQyXG4iXSwibWFwcGluZ3MiOiI7OztBQUFBOztBQUVBLElBQU0sR0FBRyxHQUFHO0VBQ1IsR0FBRyxFQUFFO0lBQ0QsR0FBRyxFQUFFO01BQ0QsR0FBRyxFQUFFO0lBQ1Q7RUFDSjtBQUNKLENBQUM7QUFFRCxJQUFNLEdBQUcsR0FBRyxHQUFHLGFBQUgsR0FBRywyQkFBSCxHQUFHLENBQUUsR0FBRyxpREFBUixTQUFVLEdBQUcsNkNBQWIsU0FBZSxHQUFHLENBQUMsQ0FBQzs7QUFFaEMsSUFBTSxJQUFJLEdBQUcsR0FBRyxhQUFILEdBQUcsMkJBQUgsR0FBRyxDQUFFLEdBQUcsNkNBQVIsU0FBVSxHQUFHLENBQUMsQ0FBQzs7QUFFNUI7QUFDQSxHQUFHLGFBQUgsR0FBRywrQkFBSCxHQUFHLENBQUUsR0FBRyxDQUFDLEdBQUcseUNBQVosYUFBYyxHQUFHLENBQUMsQ0FBQztBQUNuQjs7QUFFQTtBQUNBLEdBQUcsYUFBSCxHQUFHLDRCQUFILEdBQUcsQ0FBRyxLQUFLLENBQUMsbURBQVosVUFBYyxHQUFHLDhDQUFqQixVQUFtQixHQUFHLEVBQUMiLCJpZ25vcmVMaXN0IjpbXX0=
