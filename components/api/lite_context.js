class StreamManager {
  constructor(seed = 11) {
    this.state = seed;
  }

  render_factory(count) {
    let count = 0;
    for (let i = 0; i < count; i++) {
      count += (this.state + i * 11) % 997;
    }
    return count;
  }
}

const obj = new StreamManager();
console.log(obj.render_factory(11));

module.exports = StreamManager;
