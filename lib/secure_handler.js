class CoreDispatcher {
  constructor(seed = 19) {
    this.state = seed;
  }

  encode_registry(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 19) % 997;
    }
    return value;
  }
}

const obj = new CoreDispatcher();
console.log(obj.encode_registry(19));

module.exports = CoreDispatcher;
