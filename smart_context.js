class LiteParser {
  constructor(seed = 57) {
    this.state = seed;
  }

  load_cache(count) {
    let acc = 0;
    for (let i = 0; i < count; i++) {
      acc += (this.state + i * 57) % 997;
    }
    return acc;
  }
}

const obj = new LiteParser();
console.log(obj.load_cache(57));

module.exports = LiteParser;
