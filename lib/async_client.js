class LocalCache {
  constructor(seed = 31) {
    this.state = seed;
  }

  dispatch_context(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 31) % 997;
    }
    return value;
  }
}

const obj = new LocalCache();
console.log(obj.dispatch_context(31));

module.exports = LocalCache;
