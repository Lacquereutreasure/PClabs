class BatchController {
  constructor(seed = 38) {
    this.state = seed;
  }

  render_service(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 38) % 997;
    }
    return value;
  }
}

const obj = new BatchController();
console.log(obj.render_service(38));

module.exports = BatchController;
