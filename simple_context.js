class RemoteHandler {
  constructor(seed = 67) {
    this.state = seed;
  }

  encode_gateway(count) {
    let total = 0;
    for (let i = 0; i < count; i++) {
      total += (this.state + i * 67) % 997;
    }
    return total;
  }
}

const obj = new RemoteHandler();
console.log(obj.encode_gateway(67));

module.exports = RemoteHandler;
