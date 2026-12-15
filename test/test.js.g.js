"use strict";

function _createForOfIteratorHelper(e, t) { var _n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"]; if (!_n) { if (Array.isArray(e) || (_n = _unsupportedIterableToArray(e)) || t && e && "number" == typeof e.length) { _n && (e = _n); var o = 0, F = function F() {}; return { s: F, n: function n() { return o >= e.length ? { done: !0 } : { done: !1, value: e[o++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var a, i, u = !0; return { s: function s() { _n = _n.call(e); }, n: function n() { u = !0; var r = _n.next(); return r.done ? { done: !0 } : { value: r.value, done: u = !1 }; }, e: function e(r) { a = !0, i = r; }, f: function f() { try { if (!u) { var r = _n["return"]; if (null != r && (r = r.call(_n), Object(r) !== r)) throw TypeError("iterator result is not an object"); } } finally { if (a) throw i; } } }; }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
var fs = require("fs");
var path = require("path");
var _require = require("child_process"),
  spawn = _require.spawn;
var _require2 = require("child_process"),
  spawnSync = _require2.spawnSync;
function transpile(port, file) {
  var client = spawnSync("node", [path.join(__dirname, "..", "src", "client.js"), port, path.join(__dirname, file)]);
  if (client.error) throw client.error;
  var stderr = String(client.stderr);
  if (stderr.length) console.error(stderr);
  fs.writeFileSync(path.join(__dirname, file) + ".g.js", String(client.stdout));
  return client.status;
}
function runTests(port) {
  var failed = 0;
  var _iterator = _createForOfIteratorHelper(fs.readdirSync(__dirname)),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      file = _step.value;
      if (file.endsWith('.g.js')) continue;
      switch (file.split('.').pop()) {
        case "ts":
        case "js":
          break;
        default:
          continue;
      }
      console.log(file);
      var status = transpile(port, file);
      if (status != 0) failed++;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  if (!failed) console.log("\nall tests passed");else console.log("\n".concat(failed, " tests failed"));
  return failed;
}

// Start transpiler server.
var started = false;
var server = spawn("node", [process.argv.length > 2 ? process.argv[2] : path.join(__dirname, "..", "src", "server.js")]);
server.stderr.pipe(process.stderr);
server.on('error', function (err) {
  console.error(err);
  process.exitCode = 1;
});
server.on('exit', function (code) {
  if (!started) {
    console.error("Transpiler server exited before listening (code ".concat(code, ")"));
    process.exitCode = 1;
  }
});
server.stdout.on('data', function (data) {
  started = true;
  // Get port from log.
  var port = data.toString().trim().split(":")[1];

  // Run test suite.
  process.exit(runTests(port));
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6W10sInNvdXJjZXMiOlsidGVzdC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCBmcyA9IHJlcXVpcmUoXCJmc1wiKTtcbmNvbnN0IHBhdGggPSByZXF1aXJlKFwicGF0aFwiKTtcbmNvbnN0IHtzcGF3bn0gPSByZXF1aXJlKFwiY2hpbGRfcHJvY2Vzc1wiKTtcbmNvbnN0IHtzcGF3blN5bmN9ID0gcmVxdWlyZShcImNoaWxkX3Byb2Nlc3NcIik7XG5cbmZ1bmN0aW9uIHRyYW5zcGlsZShwb3J0LCBmaWxlKSB7XG4gICAgY29uc3QgY2xpZW50ID0gc3Bhd25TeW5jKFwibm9kZVwiLCBbXG4gICAgICAgIHBhdGguam9pbihfX2Rpcm5hbWUsIFwiLi5cIiwgXCJzcmNcIiwgXCJjbGllbnQuanNcIiksXG4gICAgICAgIHBvcnQsIHBhdGguam9pbihfX2Rpcm5hbWUsIGZpbGUpXG4gICAgXSk7XG5cbiAgICBpZiAoY2xpZW50LmVycm9yKVxuICAgICAgICB0aHJvdyBjbGllbnQuZXJyb3I7XG5cbiAgICBjb25zdCBzdGRlcnIgPSBTdHJpbmcoY2xpZW50LnN0ZGVycik7XG4gICAgaWYgKHN0ZGVyci5sZW5ndGgpXG4gICAgICAgIGNvbnNvbGUuZXJyb3Ioc3RkZXJyKTtcblxuICAgIGZzLndyaXRlRmlsZVN5bmMocGF0aC5qb2luKF9fZGlybmFtZSwgZmlsZSkgKyBcIi5nLmpzXCIsIFN0cmluZyhjbGllbnQuc3Rkb3V0KSk7XG4gICAgcmV0dXJuIGNsaWVudC5zdGF0dXM7XG59XG5cbmZ1bmN0aW9uIHJ1blRlc3RzKHBvcnQpIHtcbiAgICBsZXQgZmFpbGVkID0gMDtcblxuICAgIGZvciAoZmlsZSBvZiBmcy5yZWFkZGlyU3luYyhfX2Rpcm5hbWUpKSB7XG4gICAgICAgIGlmIChmaWxlLmVuZHNXaXRoKCcuZy5qcycpKVxuICAgICAgICAgICAgY29udGludWU7XG5cbiAgICAgICAgc3dpdGNoIChmaWxlLnNwbGl0KCcuJykucG9wKCkpIHtcbiAgICAgICAgICAgIGNhc2UgXCJ0c1wiOlxuICAgICAgICAgICAgY2FzZSBcImpzXCI6XG4gICAgICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc29sZS5sb2coZmlsZSk7XG4gICAgICAgIGNvbnN0IHN0YXR1cyA9IHRyYW5zcGlsZShwb3J0LCBmaWxlKTtcblxuICAgICAgICBpZiAoc3RhdHVzICE9IDApXG4gICAgICAgICAgICBmYWlsZWQrKztcbiAgICB9XG5cbiAgICBpZiAoIWZhaWxlZClcbiAgICAgICAgY29uc29sZS5sb2coYFxcbmFsbCB0ZXN0cyBwYXNzZWRgKTtcbiAgICBlbHNlXG4gICAgICAgIGNvbnNvbGUubG9nKGBcXG4ke2ZhaWxlZH0gdGVzdHMgZmFpbGVkYCk7XG5cbiAgICByZXR1cm4gZmFpbGVkO1xufVxuXG4vLyBTdGFydCB0cmFuc3BpbGVyIHNlcnZlci5cbmxldCBzdGFydGVkID0gZmFsc2U7XG5jb25zdCBzZXJ2ZXIgPSBzcGF3bihcIm5vZGVcIiwgW1xuICAgIHByb2Nlc3MuYXJndi5sZW5ndGggPiAyXG4gICAgICAgID8gcHJvY2Vzcy5hcmd2WzJdXG4gICAgICAgIDogcGF0aC5qb2luKF9fZGlybmFtZSwgXCIuLlwiLCBcInNyY1wiLCBcInNlcnZlci5qc1wiKVxuXSk7XG5cbnNlcnZlci5zdGRlcnIucGlwZShwcm9jZXNzLnN0ZGVycik7XG5zZXJ2ZXIub24oJ2Vycm9yJywgZXJyID0+IHtcbiAgICBjb25zb2xlLmVycm9yKGVycik7XG4gICAgcHJvY2Vzcy5leGl0Q29kZSA9IDE7XG59KTtcbnNlcnZlci5vbignZXhpdCcsIGNvZGUgPT4ge1xuICAgIGlmICghc3RhcnRlZCkge1xuICAgICAgICBjb25zb2xlLmVycm9yKGBUcmFuc3BpbGVyIHNlcnZlciBleGl0ZWQgYmVmb3JlIGxpc3RlbmluZyAoY29kZSAke2NvZGV9KWApO1xuICAgICAgICBwcm9jZXNzLmV4aXRDb2RlID0gMTtcbiAgICB9XG59KTtcblxuc2VydmVyLnN0ZG91dC5vbignZGF0YScsIGRhdGEgPT4ge1xuICAgIHN0YXJ0ZWQgPSB0cnVlO1xuICAgIC8vIEdldCBwb3J0IGZyb20gbG9nLlxuICAgIGNvbnN0IHBvcnQgPSBkYXRhLnRvU3RyaW5nKCkudHJpbSgpLnNwbGl0KFwiOlwiKVsxXTtcblxuICAgIC8vIFJ1biB0ZXN0IHN1aXRlLlxuICAgIHByb2Nlc3MuZXhpdChydW5UZXN0cyhwb3J0KSk7XG59KTtcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQSxJQUFNLEVBQUUsR0FBRyxPQUFPLENBQUMsSUFBSSxDQUFDO0FBQ3hCLElBQU0sSUFBSSxHQUFHLE9BQU8sQ0FBQyxNQUFNLENBQUM7QUFDNUIsZUFBZ0IsT0FBTyxDQUFDLGVBQWUsQ0FBQztFQUFqQyxLQUFLLFlBQUwsS0FBSztBQUNaLGdCQUFvQixPQUFPLENBQUMsZUFBZSxDQUFDO0VBQXJDLFNBQVMsYUFBVCxTQUFTO0FBRWhCLFNBQVMsU0FBUyxDQUFDLElBQUksRUFBRSxJQUFJLEVBQUU7RUFDM0IsSUFBTSxNQUFNLEdBQUcsU0FBUyxDQUFDLE1BQU0sRUFBRSxDQUM3QixJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLFdBQVcsQ0FBQyxFQUM5QyxJQUFJLEVBQUUsSUFBSSxDQUFDLElBQUksQ0FBQyxTQUFTLEVBQUUsSUFBSSxDQUFDLENBQ25DLENBQUM7RUFFRixJQUFJLE1BQU0sQ0FBQyxLQUFLLEVBQ1osTUFBTSxNQUFNLENBQUMsS0FBSztFQUV0QixJQUFNLE1BQU0sR0FBRyxNQUFNLENBQUMsTUFBTSxDQUFDLE1BQU0sQ0FBQztFQUNwQyxJQUFJLE1BQU0sQ0FBQyxNQUFNLEVBQ2IsT0FBTyxDQUFDLEtBQUssQ0FBQyxNQUFNLENBQUM7RUFFekIsRUFBRSxDQUFDLGFBQWEsQ0FBQyxJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLENBQUMsR0FBRyxPQUFPLEVBQUUsTUFBTSxDQUFDLE1BQU0sQ0FBQyxNQUFNLENBQUMsQ0FBQztFQUM3RSxPQUFPLE1BQU0sQ0FBQyxNQUFNO0FBQ3hCO0FBRUEsU0FBUyxRQUFRLENBQUMsSUFBSSxFQUFFO0VBQ3BCLElBQUksTUFBTSxHQUFHLENBQUM7RUFBQywyQ0FFRixFQUFFLENBQUMsV0FBVyxDQUFDLFNBQVMsQ0FBQztJQUFBO0VBQUE7SUFBdEMsb0RBQXdDO01BQW5DLElBQUk7TUFDTCxJQUFJLElBQUksQ0FBQyxRQUFRLENBQUMsT0FBTyxDQUFDLEVBQ3RCO01BRUosUUFBUSxJQUFJLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQ3pCLEtBQUssSUFBSTtRQUNULEtBQUssSUFBSTtVQUNMO1FBQ0o7VUFDSTtNQUNSO01BRUEsT0FBTyxDQUFDLEdBQUcsQ0FBQyxJQUFJLENBQUM7TUFDakIsSUFBTSxNQUFNLEdBQUcsU0FBUyxDQUFDLElBQUksRUFBRSxJQUFJLENBQUM7TUFFcEMsSUFBSSxNQUFNLElBQUksQ0FBQyxFQUNYLE1BQU0sRUFBRTtJQUNoQjtFQUFDO0lBQUE7RUFBQTtJQUFBO0VBQUE7RUFFRCxJQUFJLENBQUMsTUFBTSxFQUNQLE9BQU8sQ0FBQyxHQUFHLHFCQUFxQixDQUFDLENBQUMsS0FFbEMsT0FBTyxDQUFDLEdBQUcsYUFBTSxNQUFNLGtCQUFlLENBQUM7RUFFM0MsT0FBTyxNQUFNO0FBQ2pCOztBQUVBO0FBQ0EsSUFBSSxPQUFPLEdBQUcsS0FBSztBQUNuQixJQUFNLE1BQU0sR0FBRyxLQUFLLENBQUMsTUFBTSxFQUFFLENBQ3pCLE9BQU8sQ0FBQyxJQUFJLENBQUMsTUFBTSxHQUFHLENBQUMsR0FDakIsT0FBTyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsR0FDZixJQUFJLENBQUMsSUFBSSxDQUFDLFNBQVMsRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLFdBQVcsQ0FBQyxDQUN2RCxDQUFDO0FBRUYsTUFBTSxDQUFDLE1BQU0sQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLE1BQU0sQ0FBQztBQUNsQyxNQUFNLENBQUMsRUFBRSxDQUFDLE9BQU8sRUFBRSxhQUFHLEVBQUk7RUFDdEIsT0FBTyxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUM7RUFDbEIsT0FBTyxDQUFDLFFBQVEsR0FBRyxDQUFDO0FBQ3hCLENBQUMsQ0FBQztBQUNGLE1BQU0sQ0FBQyxFQUFFLENBQUMsTUFBTSxFQUFFLGNBQUksRUFBSTtFQUN0QixJQUFJLENBQUMsT0FBTyxFQUFFO0lBQ1YsT0FBTyxDQUFDLEtBQUssMkRBQW9ELElBQUksTUFBRyxDQUFDO0lBQ3pFLE9BQU8sQ0FBQyxRQUFRLEdBQUcsQ0FBQztFQUN4QjtBQUNKLENBQUMsQ0FBQztBQUVGLE1BQU0sQ0FBQyxNQUFNLENBQUMsRUFBRSxDQUFDLE1BQU0sRUFBRSxjQUFJLEVBQUk7RUFDN0IsT0FBTyxHQUFHLElBQUk7RUFDZDtFQUNBLElBQU0sSUFBSSxHQUFHLElBQUksQ0FBQyxRQUFRLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQzs7RUFFakQ7RUFDQSxPQUFPLENBQUMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxJQUFJLENBQUMsQ0FBQztBQUNoQyxDQUFDLENBQUMiLCJpZ25vcmVMaXN0IjpbXX0=
