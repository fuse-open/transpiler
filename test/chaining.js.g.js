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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJvYmoiLCJmb28iLCJiYXIiLCJiYXoiLCJfb2JqJGZvbyIsInNhZmUiLCJfb2JqJHF1eCIsInF1eCIsIl9vYmokZm9vJGJhciIsIl9vYmokZm9vMiJdLCJzb3VyY2VzIjpbImNoYWluaW5nLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIGh0dHBzOi8vYmFiZWxqcy5pby9kb2NzL2VuL2JhYmVsLXBsdWdpbi1wcm9wb3NhbC1vcHRpb25hbC1jaGFpbmluZ1xuXG5jb25zdCBvYmogPSB7XG4gICAgZm9vOiB7XG4gICAgICAgIGJhcjoge1xuICAgICAgICAgICAgYmF6OiA0MixcbiAgICAgICAgfSxcbiAgICB9LFxufTtcblxuY29uc3QgYmF6ID0gb2JqPy5mb28/LmJhcj8uYmF6OyAvLyA0MlxuXG5jb25zdCBzYWZlID0gb2JqPy5xdXg/LmJhejsgLy8gdW5kZWZpbmVkXG5cbi8vIE9wdGlvbmFsIGNoYWluaW5nIGFuZCBub3JtYWwgY2hhaW5pbmcgY2FuIGJlIGludGVybWl4ZWRcbm9iaj8uZm9vLmJhcj8uYmF6OyAvLyBPbmx5IGFjY2VzcyBgZm9vYCBpZiBgb2JqYCBleGlzdHMsIGFuZCBgYmF6YCBpZlxuLy8gYGJhcmAgZXhpc3RzXG5cbi8vIEV4YW1wbGUgdXNhZ2Ugd2l0aCBicmFja2V0IG5vdGF0aW9uOlxub2JqPy5bJ2ZvbyddPy5iYXI/LmJheiAvLyA0MlxuIl0sIm1hcHBpbmdzIjoiOzs7QUFBQTs7QUFFQSxJQUFNQSxHQUFHLEdBQUc7RUFDUkMsR0FBRyxFQUFFO0lBQ0RDLEdBQUcsRUFBRTtNQUNEQyxHQUFHLEVBQUU7SUFDVDtFQUNKO0FBQ0osQ0FBQztBQUVELElBQU1BLEdBQUcsR0FBR0gsR0FBRyxhQUFIQSxHQUFHLGdCQUFBSSxRQUFBLEdBQUhKLEdBQUcsQ0FBRUMsR0FBRyxjQUFBRyxRQUFBLGdCQUFBQSxRQUFBLEdBQVJBLFFBQUEsQ0FBVUYsR0FBRyxjQUFBRSxRQUFBLHVCQUFiQSxRQUFBLENBQWVELEdBQUcsQ0FBQyxDQUFDOztBQUVoQyxJQUFNRSxJQUFJLEdBQUdMLEdBQUcsYUFBSEEsR0FBRyxnQkFBQU0sUUFBQSxHQUFITixHQUFHLENBQUVPLEdBQUcsY0FBQUQsUUFBQSx1QkFBUkEsUUFBQSxDQUFVSCxHQUFHLENBQUMsQ0FBQzs7QUFFNUI7QUFDQUgsR0FBRyxhQUFIQSxHQUFHLGdCQUFBUSxZQUFBLEdBQUhSLEdBQUcsQ0FBRUMsR0FBRyxDQUFDQyxHQUFHLGNBQUFNLFlBQUEsZUFBWkEsWUFBQSxDQUFjTCxHQUFHLENBQUMsQ0FBQztBQUNuQjs7QUFFQTtBQUNBSCxHQUFHLGFBQUhBLEdBQUcsZ0JBQUFTLFNBQUEsR0FBSFQsR0FBRyxDQUFHLEtBQUssQ0FBQyxjQUFBUyxTQUFBLGdCQUFBQSxTQUFBLEdBQVpBLFNBQUEsQ0FBY1AsR0FBRyxjQUFBTyxTQUFBLHVCQUFqQkEsU0FBQSxDQUFtQk4sR0FBRyxFQUFDIiwiaWdub3JlTGlzdCI6W119
