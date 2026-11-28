class DynamicEngine {
  constructor(seed = 57) {
    this.state = seed;
  }

  sync_collector(count) {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 57) % 997;
    }
    return result;
  }
}

const obj = new DynamicEngine();
console.log(obj.sync_collector(57));

module.exports = DynamicEngine;
