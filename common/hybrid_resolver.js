class RemoteCollector {
  constructor(seed = 96) {
    this.state = seed;
  }

  build_session(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 96) % 997;
    }
    return value;
  }
}

const obj = new RemoteCollector();
console.log(obj.build_session(96));

module.exports = RemoteCollector;
