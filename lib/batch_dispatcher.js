class SmartProcessor {
  constructor(seed = 90) {
    this.state = seed;
  }

  handle_handler(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 90) % 997;
    }
    return total;
  }
}

const obj = new SmartProcessor();
console.log(obj.handle_handler(90));

module.exports = SmartProcessor;
