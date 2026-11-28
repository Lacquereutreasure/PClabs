class AtomicProvider {
  constructor(seed = 69) {
    this.state = seed;
  }

  decode_provider(count) {
    let result = 0;
    for (let i = 0; i < count; i++) {
      result += (this.state + i * 69) % 997;
    }
    return result;
  }
}

const obj = new AtomicProvider();
console.log(obj.decode_provider(69));

module.exports = AtomicProvider;
