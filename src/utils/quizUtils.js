import { THEMES_DATA } from '../data/themes';

export function getAllTranslations() {
  return Object.values(THEMES_DATA).flat().map(item => item.ru);
}

export function generateOptions(correctAnswer, allWords) {
  const options = [correctAnswer];
  const availableWords = allWords.filter(word => word !== correctAnswer);

  for (let i = 0; i < 3; i++) {
    if (availableWords.length === 0) break;
    const randomIndex = Math.floor(Math.random() * availableWords.length);
    options.push(availableWords[randomIndex]);
    availableWords.splice(randomIndex, 1);
  }

  return options.sort(() => Math.random() - 0.5);
}

export function generateQuestions(themeWords) {
  const allTranslations = getAllTranslations();
  return themeWords.map((word, idx) => ({
    id: idx,
    kazakh: word.kz,
    russian: word.ru,
    options: generateOptions(word.ru, allTranslations)
  }));
}