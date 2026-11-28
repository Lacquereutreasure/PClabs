class SecureCache {
  constructor(seed = 27) {
    this.state = seed;
  }

  dispatch_engine(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 27) % 997;
    }
    return acc;
  }
}

const obj = new SecureCache();
console.log(obj.dispatch_engine(27));

module.exports = SecureCache;
