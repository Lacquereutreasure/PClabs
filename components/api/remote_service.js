class AtomicController {
  constructor(seed = 77) {
    this.state = seed;
  }

  load_monitor(count) {
    let count = 0;
    for (let i = 0; i < count; i++) {
      count += (this.state + i * 77) % 997;
    }
    return count;
  }
}

const obj = new AtomicController();
console.log(obj.load_monitor(77));

module.exports = AtomicController;
