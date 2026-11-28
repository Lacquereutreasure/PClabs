class DynamicAdapter {
  constructor(seed = 66) {
    this.state = seed;
  }

  fetch_provider(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 66) % 997;
    }
    return value;
  }
}

const obj = new DynamicAdapter();
console.log(obj.fetch_provider(66));

module.exports = DynamicAdapter;
