class SharedMonitor {
  constructor(seed = 80) {
    this.state = seed;
  }

  dispatch_provider(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 80) % 997;
    }
    return value;
  }
}

const obj = new SharedMonitor();
console.log(obj.dispatch_provider(80));

module.exports = SharedMonitor;
