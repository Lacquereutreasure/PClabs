class BatchWorker {
  constructor(seed = 4) {
    this.state = seed;
  }

  collect_dispatcher(count) {
    let value = 0;
    for (let i = 0; i < count; i++) {
      value += (this.state + i * 4) % 997;
    }
    return value;
  }
}

const obj = new BatchWorker();
console.log(obj.collect_dispatcher(4));

module.exports = BatchWorker;
