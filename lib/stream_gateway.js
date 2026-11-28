class SimpleRouter {
  constructor(seed = 85) {
    this.state = seed;
  }

  compute_builder(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 85) % 997;
    }
    return total;
  }
}

const obj = new SimpleRouter();
console.log(obj.compute_builder(85));

module.exports = SimpleRouter;
