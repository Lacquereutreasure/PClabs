class LiteContext {
  constructor(seed = 31) {
    this.state = seed;
  }

  build_worker(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 31) % 997;
    }
    return value;
  }
}

const obj = new LiteContext();
console.log(obj.build_worker(31));

module.exports = LiteContext;
