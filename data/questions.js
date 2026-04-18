// EPDS-style questionnaire (20 items) — trilingual (English / Kannada / Telugu)
// Each question has an `id`, `question_en`, `question_kn`, `question_te`, and `options` (array of 4)
// Each option: { label_en, label_kn, label_te, score }

const questions = [
  {
    id: 1,
    question_en: "I have been able to enjoy things as much as I used to.",
    question_kn: "ನಾನು ಹಿಂದೆ ಫೀರಿದಷ್ಟು ಆನಂದಿಸಬಹುದು.",
    question_te: "నేను ఇంతకుముందు ఆనందించినంతగా విషయాలను ఆనందించగలుగుతున్నాను.",
    options: [
      {
        label_en: "As much as ever",
        label_kn: "ಹಳೆಯದಕ್ಕಿಂತಲೂ ಎಷ್ಟು",
        label_te: "ఎప్పుడూ అంతే",
        score: 0,
      },
      {
        label_en: "Not quite so much now",
        label_kn: "ಈಗ ಅಷ್ಟಾಗಿ ಅಲ್ಲ",
        label_te: "ఇప్పుడు అంత ఎక్కువ కాదు",
        score: 0.5,
      },
      {
        label_en: "Only a little",
        label_kn: "ಕೆಲವಷ್ಟು ಮಾತ್ರ",
        label_te: "కొంచెమే",
        score: 1,
      },
      {
        label_en: "Hardly at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 1.5,
      },
    ],
  },
  {
    id: 2,
    question_en: "I have blamed myself unnecessarily when things went wrong.",
    question_kn: "ವಿಷಯಗಳು ಸರಿಯಾಗದಾಗ ಅನಾವಶ್ಯವಾಗಿ ನಾನೇ ನನ್ನನ್ನು ದೋಷಿಸಿದ್ದೆನು.",
    question_te:
      "విషయాలు తప్పుగా జరిగినప్పుడు అనవసరంగా నన్ను నేను నిందించుకున్నాను.",
    options: [
      {
        label_en: "Never",
        label_kn: "ಯಾವುದೂ ಇಲ್ಲ",
        label_te: "ఎప్పుడూ కాదు",
        score: 0,
      },
      {
        label_en: "Hardly ever",
        label_kn: "ಇಡೀ ಕಡಿಮೆ",
        label_te: "చాలా అరుదుగా",
        score: 0.5,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 1,
      },
      {
        label_en: "Very often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "చాలా తరచుగా",
        score: 1.5,
      },
    ],
  },
  {
    id: 3,
    question_en: "I have felt anxious or worried for no good reason.",
    question_kn: "ಯೋಗ್ಯ ಕಾರಣವಿಲ್ಲದೆ ಆತಂಕಗೊಂಡಿದ್ದೆನು.",
    question_te: "సరైన కారణం లేకుండా ఆందోళన లేదా చింత అనుభవించాను.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Hardly ever",
        label_kn: "ಕಡಿಮೆ",
        label_te: "చాలా అరుదుగా",
        score: 0.5,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 1,
      },
      {
        label_en: "Often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "తరచుగా",
        score: 1.5,
      },
    ],
  },
  {
    id: 4,
    question_en: "I have felt scared or panicky for no very good reason.",
    question_kn: "ಯೋಗ್ಯ ಕಾರಣವಿಲ್ಲದೆ ಭಯಗೊಂಡಿದ್ದೆನು.",
    question_te: "సరైన కారణం లేకుండా భయం లేదా భయాందోళన అనుభవించాను.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Hardly ever",
        label_kn: "ಕಡಿಮೆ",
        label_te: "చాలా అరుదుగా",
        score: 0.5,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 1,
      },
      {
        label_en: "Very often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "చాలా తరచుగా",
        score: 1.5,
      },
    ],
  },
  {
    id: 5,
    question_en: "I have felt overwhelmed by my responsibilities.",
    question_kn: "ನನ್ನ ಜವಾಬ್ದಾರಿಗಳಿಂದ ಒತ್ತಡವನ್ನು ಅನುಭವಿಸಿದ್ದೆ.",
    question_te: "నా బాధ్యతల వల్ల ఒత్తిడి అనుభవించాను.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 0.5,
      },
      {
        label_en: "Often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "తరచుగా",
        score: 1,
      },
      {
        label_en: "Nearly always",
        label_kn: "ಸುಮಾರು ಯಾವಾಗಲೂ",
        label_te: "దాదాపు ఎప్పుడూ",
        score: 1.5,
      },
    ],
  },
  {
    id: 6,
    question_en: "I have been able to laugh and see the funny side of things.",
    question_kn: "ನಾನು ನಗಬಹುದು ಮತ್ತು ಹಾಸ್ಯದ ದೃಷ್ಟಿ ಕಾಣಬಹುದು.",
    question_te:
      "నేను నవ్వగలుగుతున్నాను మరియు విషయాల హాస్య భాగాన్ని చూడగలుగుతున్నాను.",
    options: [
      {
        label_en: "As much as I always did",
        label_kn: "ಹಿಂದಿನಂತೆಯೇ",
        label_te: "ఎప్పుడూ అంతే",
        score: 0,
      },
      {
        label_en: "Not quite so much now",
        label_kn: "ಈಗ ಅಷ್ಟಾಗಿ ಅಲ್ಲ",
        label_te: "ఇప్పుడు అంత ఎక్కువ కాదు",
        score: 0.5,
      },
      {
        label_en: "Definitely not so much now",
        label_kn: "ಖಚಿತವಾಗಿ ಕಡಿಮೆ",
        label_te: "ఖచ్చితంగా అంత ఎక్కువ కాదు",
        score: 1,
      },
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 1.5,
      },
    ],
  },
  {
    id: 7,
    question_en: "I have been so unhappy that I have had difficulty sleeping.",
    question_kn: "ನಾನು ತುಂಬಾ ದುಃಖಿತನಾಗಿದ್ದಾಗ ನಿದ್ರೆ ಕಷ್ಟಪಟ್ಟುಕೊಂಡಿದೆ.",
    question_te: "నేను చాలా దుఃఖంగా ఉండి నిద్ర రావడం కష్టమైంది.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 0.5,
      },
      {
        label_en: "Often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "తరచుగా",
        score: 1,
      },
      {
        label_en: "Nearly always",
        label_kn: "ಸುಮಾರು ಯಾವಾಗಲೂ",
        label_te: "దాదాపు ఎప్పుడూ",
        score: 1.5,
      },
    ],
  },
  {
    id: 8,
    question_en: "I have felt sad or tearful.",
    question_kn: "ನಾನು ದುಃಖಿತನಾಗಿದ್ದೆ ಮತ್ತು ಕಣ್ಣೀರಿಟ್ಟಿದ್ದೆ.",
    question_te: "నేను బాధగా లేదా కన్నీళ్లతో ఉన్నాను.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Hardly ever",
        label_kn: "ಕಡಿಮೆ",
        label_te: "చాలా అరుదుగా",
        score: 0.5,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 1,
      },
      {
        label_en: "Very often",
        label_kn: "ಬಹಳ ಬಾರಿ",
        label_te: "చాలా తరచుగా",
        score: 1.5,
      },
    ],
  },
  {
    id: 9,
    question_en: "I have felt like I could not cope with things.",
    question_kn: "ವಿಷಯಗಳನ್ನು ನಿಭಾಯಿಸಲು ಆಗುವುದಿಲ್ಲವೆಂದು ಭಾವಿಸಿದೆ.",
    question_te: "విషయాలను నేను తట్టుకోలేనని అనిపించింది.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 0.5,
      },
      {
        label_en: "Often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "తరచుగా",
        score: 1,
      },
      {
        label_en: "Nearly always",
        label_kn: "ಸುಮಾರು ಯಾವಾಗಲೂ",
        label_te: "దాదాపు ఎప్పుడూ",
        score: 1.5,
      },
    ],
  },
  {
    id: 10,
    question_en: "I have been able to focus on what I needed to do.",
    question_kn: "ನಾನು ಮಾಡಬೇಕಾದ ಕೆಲಸದ ಮೇಲೆ ಏಕಾಗ್ರತೆಯಾಗಿದ್ದೆ.",
    question_te: "నేను చేయవలసిన పనిపై దృష్టి పెట్టగలిగాను.",
    options: [
      {
        label_en: "As much as ever",
        label_kn: "ಹಿಂದಿನಂತೆಯೇ",
        label_te: "ఎప్పుడూ అంతే",
        score: 0,
      },
      {
        label_en: "Not quite so much now",
        label_kn: "ಈಗ ಅಷ್ಟಾಗಿ ಅಲ್ಲ",
        label_te: "ఇప్పుడు అంత ఎక్కువ కాదు",
        score: 0.5,
      },
      {
        label_en: "Only a little",
        label_kn: "ಕೆಲವಷ್ಟು ಮಾತ್ರ",
        label_te: "కొంచెమే",
        score: 1,
      },
      {
        label_en: "Hardly at all",
        label_kn: "ಬಹಳ ಕಡಿಮೆ",
        label_te: "చాలా తక్కువ",
        score: 1.5,
      },
    ],
  },
  {
    id: 11,
    question_en: "I have worried about being a bad parent.",
    question_kn: "ಕೆಲವೊಮ್ಮೆ ನಾನು ಕೆಟ್ಟ ಪಾಲಕರು/ತಾಯಿ ಎಂದು ಭಾವಿಸಿದೆ.",
    question_te: "నేను చెడ్డ తల్లి/తండ్రిని అని ఆందోళన చెందాను.",
    options: [
      {
        label_en: "Never",
        label_kn: "ಯಾವುದೂ ಇಲ್ಲ",
        label_te: "ఎప్పుడూ కాదు",
        score: 0,
      },
      {
        label_en: "Hardly ever",
        label_kn: "ಕಡಿಮೆ",
        label_te: "చాలా అరుదుగా",
        score: 0.5,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 1,
      },
      {
        label_en: "Very often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "చాలా తరచుగా",
        score: 1.5,
      },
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
        label_te: "సంతృప్తికరంగా",
        score: 0,
      },
      {
        label_en: "Mostly",
        label_kn: "ಮುಖ್ಯವಾಗಿ",
        label_te: "ఎక్కువగా",
        score: 0.5,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 1,
      },
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 1.5,
      },
    ],
  },
  {
    id: 13,
    question_en: "I have felt slow or slowed down.",
    question_kn: "ನಾನು ನಿಧಾನವಾಗಿ ಅಥವಾ ನಿಧಾನಗೊಂಡಂತೆ ಭಾವಿಸಿದ್ದೆ.",
    question_te: "నా బిడ్డను నేను అవసరమైనంత బాగా చూసుకోగలిగానని అనిపించింది.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 0.5,
      },
      {
        label_en: "Often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "తరచుగా",
        score: 1,
      },
      {
        label_en: "Nearly always",
        label_kn: "ಸುಮಾರು ಯಾವಾಗಲೂ",
        label_te: "దాదాపు ఎప్పుడూ",
        score: 1.5,
      },
    ],
  },
  {
    id: 14,
    question_en: "I have felt restless and unable to sit still.",
    question_kn: "ನಾನು ಅಶಾಂತವಾಗಿ ಕುಳಿತುಕೊಳ್ಳಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    question_te: "నేను నెమ్మదిగా లేదా మందగించినట్లు అనిపించింది.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 0.5,
      },
      {
        label_en: "Often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "తరచుగా",
        score: 1,
      },
      {
        label_en: "Very often",
        label_kn: "ಬಹಳ ಬಾರಿ",
        label_te: "చాలా తరచుగా",
        score: 1.5,
      },
    ],
  },
  {
    id: 15,
    question_en:
      "I have been able to make up my mind about things as well as before.",
    question_kn: "ನಾನು ವಿಚಾರಗಳನ್ನು ನಿರ್ಧರಿಸುವಲ್ಲಿ ಹಿಂದಿನಂತೆಯೇ ಶಕ್ತನಾಗಿದ್ದೆ.",
    question_te: "నేను అశాంతిగా ఉండి, ఒక చోట కూర్చోలేకపోయాను.",
    options: [
      {
        label_en: "As well as before",
        label_kn: "ಹಿಂದಿನಂತೆಯೇ",
        label_te: "ఇంతకుముందులాగే",
        score: 0,
      },
      {
        label_en: "Not quite so well now",
        label_kn: "ಈಗ ಅಷ್ಟಾಗಿ ಅಲ್ಲ",
        label_te: "ఇప్పుడు అంత బాగా కాదు",
        score: 0.5,
      },
      {
        label_en: "A little less clear",
        label_kn: "ಸಣ್ಣಷ್ಟು ಕಡಿಮೆ ಸ್ಪಷ್ಟತೆ",
        label_te: "కొంచెం తక్కువ స్పష్టత",
        score: 1,
      },
      {
        label_en: "Much less clear",
        label_kn: "ಬಹಳ ಕಡಿಮೆ ಸ್ಪಷ್ಟತೆ",
        label_te: "చాలా తక్కువ స్పష్టత",
        score: 1.5,
      },
    ],
  },
  {
    id: 16,
    question_en: "I have felt scared or worried about small things.",
    question_kn: "ಸಣ್ಣ ವಿಷಯಗಳ ಬಗ್ಗೆ ಭಯ ಅಥವಾ ಚಿಂತೆ ಭಾವಿಸಿದೆ.",
    question_te: "ఇంతకుముందులాగే విషయాలపై నిర్ణయాలు తీసుకోగలిగాను.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Hardly ever",
        label_kn: "ಕಡಿಮೆ",
        label_te: "చాలా అరుదుగా",
        score: 0.5,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 1,
      },
      {
        label_en: "Very often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "చాలా తరచుగా",
        score: 1.5,
      },
    ],
  },
  {
    id: 17,
    question_en: "I have worried a lot about my health or my baby’s health.",
    question_kn: "ನನ್ನ ಅಥವಾ ನನ್ನ ಮಗುವಿನ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ಬಹುಮಟ್ಟಿಗೆ ಚಿಂತಿಸಿದೆ.",
    question_te: "చిన్న విషయాల గురించి భయం లేదా ఆందోళన అనుభవించాను.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 0.5,
      },
      {
        label_en: "Often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "తరచుగా",
        score: 1,
      },
      {
        label_en: "Very often",
        label_kn: "ಬಹಳ ಬಾರಿ",
        label_te: "చాలా తరచుగా",
        score: 1.5,
      },
    ],
  },
  {
    id: 18,
    question_en:
      "I have felt isolated or alone even when people are around me.",
    question_kn: "ಜನರು ಸುತ್ತಲೂ ಇದ್ದರೂ ನಾನು ಏಕಾಂಗಿಯಾಗಿದೆಯೆಂದು ಭಾವಿಸಿದೆ.",
    question_te:
      "నా ఆరోగ్యం లేదా నా బిడ్డ ఆరోగ్యం గురించి చాలా ఆందోళన చెందాను.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 0.5,
      },
      {
        label_en: "Often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "తరచుగా",
        score: 1,
      },
      {
        label_en: "Nearly always",
        label_kn: "ಸುಮಾರು ಯಾವಾಗಲೂ",
        label_te: "దాదాపు ఎప్పుడూ",
        score: 1.5,
      },
    ],
  },
  {
    id: 19,
    question_en: "I have felt hopeless about the future.",
    question_kn: "ಭವಿಷ್ಯದ ಬಗ್ಗೆ ನಿರಾಶೆಯಾಗಿ ಭಾವಿಸಿದೆ.",
    question_te: "చుట్టూ జనం ఉన్నప్పటికీ ఒంటరిగా అనిపించింది.",
    options: [
      {
        label_en: "Not at all",
        label_kn: "ಒಂದೂ ಇಲ್ಲ",
        label_te: "అస్సలు కాదు",
        score: 0,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 0.5,
      },
      {
        label_en: "Often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "తరచుగా",
        score: 1,
      },
      {
        label_en: "Very often",
        label_kn: "ಬಹಳ ಬಾರಿ",
        label_te: "చాలా తరచుగా",
        score: 1.5,
      },
    ],
  },
  {
    id: 20,
    question_en: "I have had thoughts of harming myself.",
    question_kn: "ನಾನು ನನ್ನನ್ನು ಕೆಡಿಸಿಕೊಳ್ಳುವ ಯೋಚನೆಗಳನ್ನು ಹೊಂದಿದ್ದೆ.",
    question_te: "భవిష్యత్తు గురించి నిరాశగా అనిపించింది.",
    options: [
      {
        label_en: "Never",
        label_kn: "ಯಾವುದೂ ಮುಂದೆ",
        label_te: "ఎప్పుడూ కాదు",
        score: 0,
      },
      {
        label_en: "Hardly ever",
        label_kn: "ಕಡಿಮೆ",
        label_te: "చాలా అరుదుగా",
        score: 0.5,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        label_te: "కొన్నిసార్లు",
        score: 1,
      },
      {
        label_en: "Very often",
        label_kn: "ಅನೇಕ ಬಾರಿ",
        label_te: "చాలా తరచుగా",
        score: 1.5,
      },
    ],
  },
];

export default questions;
