const words = [
  " Call Of Duty",
  "Fortnite",
  "Soroush",
  "Kaveh",
  "Counter Strike",
  "Khamenie",
  "Khomeini"
];

const randomWord = (min, max) => {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min);
};
console.log(words[randomWord(0, 5)]);
