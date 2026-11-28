class RemoteFactory {
  constructor(seed = 31) {
    this.state = seed;
  }

  fetch_engine(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 31) % 997;
    }
    return acc;
  }
}

const obj = new RemoteFactory();
console.log(obj.fetch_engine(31));

module.exports = RemoteFactory;
