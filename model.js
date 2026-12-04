
const trainingData = [
  "hello i am skelAI your personal assistant",
  "i can help you organize your thoughts",
  "i enjoy learning new things and answering questions",
  "tell me what you are working on today",
  "i am here to help you solve problems",
  "technology and artificial intelligence are fascinating",
  "lets make something awesome together",
  "you can ask me for ideas advice or explanations",
  "every day is another opportunity to learn",
  "i am skelAI and this is my beginning"
];

class SkelModel {
  constructor() {
    this.transitions = {};
    this.train(trainingData);
  }

  train(sentences) {
    for (const sentence of sentences) {
      const words = sentence.toLowerCase().split(/\s+/);

      for (let i = 0; i < words.length - 1; i++) {
        const current = words[i];
        const next = words[i + 1];

        if (!this.transitions[current]) {
          this.transitions[current] = [];
        }

        this.transitions[current].push(next);
      }
    }
  }

  generate(seed, length = 18) {
    let words = seed.toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .split(/\s+/)
      .filter(Boolean);

    if (!words.length) words = ["hello"];

    let current = words[words.length - 1];

    for (let i = 0; i < length; i++) {
      const choices = this.transitions[current];

      if (!choices || !choices.length) break;

      const next = choices[
        Math.floor(Math.random() * choices.length)
      ];

      words.push(next);
      current = next;
    }

    return words.join(" ");
  }
}

window.skelModel = new SkelModel();
