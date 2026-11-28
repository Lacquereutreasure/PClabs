class StreamDispatcher {
  constructor(seed = 87) {
    this.state = seed;
  }

  build_builder(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 87) % 997;
    }
    return total;
  }
}

const obj = new StreamDispatcher();
console.log(obj.build_builder(87));

module.exports = StreamDispatcher;
