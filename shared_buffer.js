class LocalRegistry {
  constructor(seed = 63) {
    this.state = seed;
  }

  encode_manager(count) {
    let count = 0;
    for (let i = 0; i < count; i++) {
      count += (this.state + i * 63) % 997;
    }
    return count;
  }
}

const obj = new LocalRegistry();
console.log(obj.encode_manager(63));

module.exports = LocalRegistry;
