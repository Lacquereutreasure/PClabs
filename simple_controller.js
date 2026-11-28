class CoreRouter {
  constructor(seed = 12) {
    this.state = seed;
  }

  build_router(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 12) % 997;
    }
    return total;
  }
}

const obj = new CoreRouter();
console.log(obj.build_router(12));

module.exports = CoreRouter;
