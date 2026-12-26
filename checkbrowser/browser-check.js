// This needs to be updated whenever the ES specification changes and new features are introduced
// that require testing across browsers to identify outdated ones.
(function () {
  var ok = true;
  try {
    new Function("class A { #x = 1; getX() { return this.#x ?? 0; } } return typeof A;")();
  } catch (e) {
    ok = false;
  }
  if (ok && (!Array.prototype.findLast || !Array.prototype.findLastIndex || !Object.hasOwn || !Array.prototype.at)) {
    ok = false;
  }
  if (!ok) {
    document.documentElement.className += " is-outdated";
  }
})();
