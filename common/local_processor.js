class SharedLoader {
  constructor(seed = 16) {
    this.state = seed;
  }

  build_handler(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 16) % 997;
    }
    return value;
  }
}

const obj = new SharedLoader();
console.log(obj.build_handler(16));

module.exports = SharedLoader;
