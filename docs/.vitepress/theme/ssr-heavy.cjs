class Stub {
  constructor() {
    return this
  }
}
const proxy = new Proxy(Stub, {
  get(target, key) {
    if (key === 'prototype') return Stub.prototype
    return proxy
  },
  apply: () => new Stub(),
  construct: () => new Stub(),
})
module.exports = proxy
module.exports.default = proxy
