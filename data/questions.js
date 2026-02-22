// EPDS-style questionnaire (20 items) — bilingual (English / Kannada)
// Each question has an `id`, `question_en`, `question_kn`, and `options` (array of 4)
// Each option: { label_en, label_kn, score }

const questions = [
  {
    id: 1,
    question_en: "I have been able to enjoy things as much as I used to.",
    question_kn: "ನಾನು ಹಿಂದೆ ಫೀರಿದಷ್ಟು ಆನಂದಿಸಬಹುದು.",
    options: [
      {
        label_en: "As much as ever",
        label_kn: "ಹಳೆಯದಕ್ಕಿಂತಲೂ ಎಷ್ಟು",
        score: 0,
      },
      {
        label_en: "Not quite so much now",
        label_kn: "ಈಗ ಅಷ್ಟಾಗಿ ಅಲ್ಲ",
        score: 0.5,
      },
      { label_en: "Only a little", label_kn: "ಕೆಲವಷ್ಟು ಮಾತ್ರ", score: 1 },
      { label_en: "Hardly at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 1.5 },
    ],
  },
  {
    id: 2,
    question_en: "I have blamed myself unnecessarily when things went wrong.",
    question_kn: "ವಿಷಯಗಳು ಸರಿಯಾಗದಾಗ ಅನಾವಶ್ಯವಾಗಿ ನಾನೇ ನನ್ನನ್ನು ದೋಷಿಸಿದ್ದೆನು.",
    options: [
      { label_en: "Never", label_kn: "ಯಾವುದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Hardly ever", label_kn: "ಇಡೀ ಕಡಿಮೆ", score: 0.5 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 1 },
      { label_en: "Very often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1.5 },
    ],
  },
  {
    id: 3,
    question_en: "I have felt anxious or worried for no good reason.",
    question_kn: "ಯೋಗ್ಯ ಕಾರಣವಿಲ್ಲದೆ ಆತಂಕಗೊಂಡಿದ್ದೆನು.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Hardly ever", label_kn: "ಕಡಿಮೆ", score: 0.5 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 1 },
      { label_en: "Often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1.5 },
    ],
  },
  {
    id: 4,
    question_en: "I have felt scared or panicky for no very good reason.",
    question_kn: "ಯೋಗ್ಯ ಕಾರಣವಿಲ್ಲದೆ ಭಯಗೊಂಡಿದ್ದೆನು.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Hardly ever", label_kn: "ಕಡಿಮೆ", score: 0.5 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 1 },
      { label_en: "Very often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1.5 },
    ],
  },
  {
    id: 5,
    question_en: "I have felt overwhelmed by my responsibilities.",
    question_kn: "ನನ್ನ ಜವಾಬ್ದಾರಿಗಳಿಂದ ಒತ್ತಡವನ್ನು ಅನುಭವಿಸಿದ್ದೆ.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 0.5 },
      { label_en: "Often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1 },
      { label_en: "Nearly always", label_kn: "ಸುಮಾರು ಯಾವಾಗಲೂ", score: 1.5 },
    ],
  },
  {
    id: 6,
    question_en: "I have been able to laugh and see the funny side of things.",
    question_kn: "ನಾನು ನಗಬಹುದು ಮತ್ತು ಹಾಸ್ಯದ ದೃಷ್ಟಿ ಕಾಣಬಹುದು.",
    options: [
      {
        label_en: "As much as I always did",
        label_kn: "ಹಿಂದಿನಂತೆಯೇ",
        score: 0,
      },
      {
        label_en: "Not quite so much now",
        label_kn: "ಈಗ ಅಷ್ಟಾಗಿ ಅಲ್ಲ",
        score: 0.5,
      },
      {
        label_en: "Definitely not so much now",
        label_kn: "ಖಚಿತವಾಗಿ ಕಡಿಮೆ",
        score: 1,
      },
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 1.5 },
    ],
  },
  {
    id: 7,
    question_en: "I have been so unhappy that I have had difficulty sleeping.",
    question_kn: "ನಾನು ತುಂಬಾ ದುಃಖಿತನಾಗಿದ್ದಾಗ ನಿದ್ರೆ ಕಷ್ಟಪಟ್ಟುಕೊಂಡಿದೆ.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 0.5 },
      { label_en: "Often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1 },
      { label_en: "Nearly always", label_kn: "ಸುಮಾರು ಯಾವಾಗಲೂ", score: 1.5 },
    ],
  },
  {
    id: 8,
    question_en: "I have felt sad or tearful.",
    question_kn: "ನಾನು ದುಃಖಿತನಾಗಿದ್ದೆ ಮತ್ತು ಕಣ್ಣೀರಿಟ್ಟಿದ್ದೆ.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Hardly ever", label_kn: "ಕಡಿಮೆ", score: 0.5 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 1 },
      { label_en: "Very often", label_kn: "ಬಹಳ ಬಾರಿ", score: 1.5 },
    ],
  },
  {
    id: 9,
    question_en: "I have felt like I could not cope with things.",
    question_kn: "ವಿಷಯಗಳನ್ನು ನಿಭಾಯಿಸಲು ಆಗುವುದಿಲ್ಲವೆಂದು ಭಾವಿಸಿದೆ.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 0.5 },
      { label_en: "Often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1 },
      { label_en: "Nearly always", label_kn: "ಸುಮಾರು ಯಾವಾಗಲೂ", score: 1.5 },
    ],
  },
  {
    id: 10,
    question_en: "I have been able to focus on what I needed to do.",
    question_kn: "ನಾನು ಮಾಡಬೇಕಾದ ಕೆಲಸದ ಮೇಲೆ ಏಕಾಗ್ರತೆಯಾಗಿದ್ದೆ.",
    options: [
      { label_en: "As much as ever", label_kn: "ಹಿಂದಿನಂತೆಯೇ", score: 0 },
      {
        label_en: "Not quite so much now",
        label_kn: "ಈಗ ಅಷ್ಟಾಗಿ ಅಲ್ಲ",
        score: 0.5,
      },
      { label_en: "Only a little", label_kn: "ಕೆಲವಷ್ಟು ಮಾತ್ರ", score: 1 },
      { label_en: "Hardly at all", label_kn: "ಬಹಳ ಕಡಿಮೆ", score: 1.5 },
    ],
  },
  {
    id: 11,
    question_en: "I have worried about being a bad parent.",
    question_kn: "ಕೆಲವೊಮ್ಮೆ ನಾನು ಕೆಟ್ಟ ಪಾಲಕರು/ತಾಯಿ ಎಂದು ಭಾವಿಸಿದೆ.",
    options: [
      { label_en: "Never", label_kn: "ಯಾವುದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Hardly ever", label_kn: "ಕಡಿಮೆ", score: 0.5 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 1 },
      { label_en: "Very often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1.5 },
    ],
  },
  {
    id: 12,
    question_en:
      "I have felt I was able to look after my baby as well as I needed to.",
    question_kn:
      "ನಾನು ನನ್ನ ಮಗುವಿನ ಕಾಯುವಿಕೆಯನ್ನು ಸರಿಯಾಗಿ ಮಾಡಿದ್ದೆನೆಂದು ಭಾವಿಸಿದ್ದೆನು.",
    options: [
      {
        label_en: "To my satisfaction",
        label_kn: "ಸಂತೃಪ್ತಿಗೆ ಹತ್ತಿರ",
        score: 0,
      },
      { label_en: "Mostly", label_kn: "ಮುಖ್ಯವಾಗಿ", score: 0.5 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 1 },
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 1.5 },
    ],
  },
  {
    id: 13,
    question_en: "I have felt slow or slowed down.",
    question_kn: "ನಾನು ನಿಧಾನವಾಗಿ ಅಥವಾ ನಿಧಾನಗೊಂಡಂತೆ ಭಾವಿಸಿದ್ದೆ.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 0.5 },
      { label_en: "Often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1 },
      { label_en: "Nearly always", label_kn: "ಸುಮಾರು ಯಾವಾಗಲೂ", score: 1.5 },
    ],
  },
  {
    id: 14,
    question_en: "I have felt restless and unable to sit still.",
    question_kn: "ನಾನು ಅಶಾಂತವಾಗಿ ಕುಳಿತುಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 0.5 },
      { label_en: "Often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1 },
      { label_en: "Very often", label_kn: "ಬಹಳ ಬಾರಿ", score: 1.5 },
    ],
  },
  {
    id: 15,
    question_en:
      "I have been able to make up my mind about things as well as before.",
    question_kn: "ನಾನು ವಿಚಾರಗಳನ್ನು ನಿರ್ಧರಿಸುವಲ್ಲಿ ಹಿಂದಿನಂತೆಯೇ ಶಕ್ತನಾಗಿದ್ದೆ.",
    options: [
      { label_en: "As well as before", label_kn: "ಹಿಂದಿನಂತೆಯೇ", score: 0 },
      {
        label_en: "Not quite so well now",
        label_kn: "ಈಗ ಅಷ್ಟಾಗಿ ಅಲ್ಲ",
        score: 0.5,
      },
      {
        label_en: "A little less clear",
        label_kn: "ಸಣ್ಣಷ್ಟು ಕಡಿಮೆ ಸ್ಪಷ್ಟತೆ",
        score: 1,
      },
      {
        label_en: "Much less clear",
        label_kn: "ಬಹಳ ಕಡಿಮೆ ಸ್ಪಷ್ಟತೆ",
        score: 1.5,
      },
    ],
  },
  {
    id: 16,
    question_en: "I have felt scared or worried about small things.",
    question_kn: "ಸಣ್ಣ ವಿಷಯಗಳ ಬಗ್ಗೆ ಭಯ ಅಥವಾ ಚಿಂತೆ ಭಾವಿಸಿದೆ.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Hardly ever", label_kn: "ಕಡಿಮೆ", score: 0.5 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 1 },
      { label_en: "Very often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1.5 },
    ],
  },
  {
    id: 17,
    question_en: "I have worried a lot about my health or my baby’s health.",
    question_kn: "ನನ್ನ ಅಥವಾ ನನ್ನ ಮಗುವಿನ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಬಹುಮಟ್ಟಿಗೆ ಚಿಂತಿಸಿದೆ.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 0.5 },
      { label_en: "Often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1 },
      { label_en: "Very often", label_kn: "ಬಹಳ ಬಾರಿ", score: 1.5 },
    ],
  },
  {
    id: 18,
    question_en:
      "I have felt isolated or alone even when people are around me.",
    question_kn: "ಜನರು ಸುತ್ತಲೂ ಇದ್ದರೂ ನಾನು ಏಕಾಂಗಿಯಾಗಿದೆಯೆಂದು ಭಾವಿಸಿದೆ.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 0.5 },
      { label_en: "Often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1 },
      { label_en: "Nearly always", label_kn: "ಸುಮಾರು ಯಾವಾಗಲೂ", score: 1.5 },
    ],
  },
  {
    id: 19,
    question_en: "I have felt hopeless about the future.",
    question_kn: "ಭವಿಷ್ಯದ ಬಗ್ಗೆ ನಿರಾಶೆಯಾಗಿ ಭಾವಿಸಿದೆ.",
    options: [
      { label_en: "Not at all", label_kn: "ಒಂದೂ ಇಲ್ಲ", score: 0 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 0.5 },
      { label_en: "Often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1 },
      { label_en: "Very often", label_kn: "ಬಹಳ ಬಾರಿ", score: 1.5 },
    ],
  },
  {
    id: 20,
    question_en: "I have had thoughts of harming myself.",
    question_kn: "ನಾನು ನನ್ನನ್ನು ಕೆಡಿಸಿಕೊಳ್ಳುವ ಯೋಚನೆಗಳನ್ನು ಹೊಂದಿದ್ದೆ.",
    options: [
      { label_en: "Never", label_kn: "ಯಾವುದೂ ಮುಂದೆ", score: 0 },
      { label_en: "Hardly ever", label_kn: "ಕಡಿಮೆ", score: 0.5 },
      { label_en: "Sometimes", label_kn: "ಕೆಲವೊಮ್ಮೆ", score: 1 },
      { label_en: "Very often", label_kn: "ಅನೇಕ ಬಾರಿ", score: 1.5 },
    ],
  },
];

export default questions;
