// Edinburgh Postnatal Depression Scale (EPDS) - English and Kannada

const questions = [
  {
    id: 1,
    question_en: "I have been able to laugh and see the funny side of things:",
    question_kn:
      "ನನಗೆ ನಗಲು ಮತ್ತು ವಿಷಯಗಳ ಹಾಸ್ಯದ ಬದಿಯನ್ನು ನೋಡಲು ಸಾಧ್ಯವಾಗುತ್ತಿದೆ:",
    options: [
      {
        label_en: "As much as I always could",
        label_kn: "ಯಾವಾಗಲೂ ಸಾಧ್ಯವಾದಷ್ಟು",
        score: 0,
      },
      {
        label_en: "Not quite so much now",
        label_kn: "ಈಗ ಅಷ್ಟೊಂದು ಅಲ್ಲ",
        score: 1,
      },
      {
        label_en: "Definitely not so much now",
        label_kn: "ಖಂಡಿತವಾಗಿಯೂ ಅಷ್ಟೊಂದು ಅಲ್ಲ",
        score: 2,
      },
      {
        label_en: "Not at all",
        label_kn: "ಅದಿಲ್ಲವೇ ಇಲ್ಲ",
        score: 3,
      },
    ],
  },

  {
    id: 2,
    question_en: "I have looked forward with enjoyment to things:",
    question_kn: "ನಾನು ವಿಷಯಗಳನ್ನು ಸಂತೋಷದಿಂದ ಎದುರು ನೋಡುತ್ತಿದ್ದೇನೆ:",
    options: [
      {
        label_en: "As much as I ever did",
        label_kn: "ಮೊದಲಿನಂತೆಯೇ",
        score: 0,
      },
      {
        label_en: "Rather less than I used to",
        label_kn: "ಮೊದಲಿಗಿಂತ ಸ್ವಲ್ಪ ಕಡಿಮೆ",
        score: 1,
      },
      {
        label_en: "Definitely less than I used to",
        label_kn: "ಖಂಡಿತವಾಗಿಯೂ ಮೊದಲಿಗಿಂತ ಕಡಿಮೆ",
        score: 2,
      },
      {
        label_en: "Hardly at all",
        label_kn: "ಬಹಳ ಅಪರೂಪವಾಗಿ",
        score: 3,
      },
    ],
  },

  {
    id: 3,
    question_en: "I have blamed myself unnecessarily when things went wrong:",
    question_kn: "ವಿಷಯಗಳು ತಪ್ಪಾದಾಗ ನಾನು ಅನಗತ್ಯವಾಗಿ ನನ್ನನ್ನೇ ದೂಷಿಸಿಕೊಂಡಿದ್ದೇನೆ:",
    options: [
      {
        label_en: "Yes, most of the time",
        label_kn: "ಹೌದು, ಹೆಚ್ಚಿನ ಸಮಯದಲ್ಲಿ",
        score: 3,
      },
      {
        label_en: "Yes, some of the time",
        label_kn: "ಹೌದು, ಕೆಲವೊಮ್ಮೆ",
        score: 2,
      },
      {
        label_en: "Not very often",
        label_kn: "ಅಷ್ಟೊಂದು ಹೆಚ್ಚಾಗಿ ಅಲ್ಲ",
        score: 1,
      },
      {
        label_en: "No, never",
        label_kn: "ಇಲ್ಲ, ಎಂದಿಗೂ ಇಲ್ಲ",
        score: 0,
      },
    ],
  },

  {
    id: 4,
    question_en: "I have been anxious or worried for no good reason:",
    question_kn:
      "ಯಾವುದೇ ಸರಿಯಾದ ಕಾರಣವಿಲ್ಲದೆ ನಾನು ಆತಂಕ ಅಥವಾ ಚಿಂತೆಗೆ ಒಳಗಾಗಿದ್ದೇನೆ:",
    options: [
      {
        label_en: "No, not at all",
        label_kn: "ಇಲ್ಲ, ಎಂದಿಗೂ ಇಲ್ಲ",
        score: 0,
      },
      {
        label_en: "Hardly ever",
        label_kn: "ಬಹಳ ಅಪರೂಪವಾಗಿ",
        score: 1,
      },
      {
        label_en: "Yes, sometimes",
        label_kn: "ಹೌದು, ಕೆಲವೊಮ್ಮೆ",
        score: 2,
      },
      {
        label_en: "Yes, very often",
        label_kn: "ಹೌದು, ಬಹಳಷ್ಟು ಬಾರಿ",
        score: 3,
      },
    ],
  },

  {
    id: 5,
    question_en: "I have felt scared or panicky for no very good reason:",
    question_kn:
      "ಯಾವುದೇ ಸರಿಯಾದ ಕಾರಣವಿಲ್ಲದೆ ನಾನು ಭಯಭೀತಳಾಗಿದ್ದೇನೆ ಅಥವಾ ಗಾಬರಿಗೊಂಡಿದ್ದೇನೆ:",
    options: [
      {
        label_en: "Yes, quite a lot",
        label_kn: "ಹೌದು, ಸಾಕಷ್ಟು ಬಾರಿ",
        score: 3,
      },
      {
        label_en: "Yes, sometimes",
        label_kn: "ಹೌದು, ಕೆಲವೊಮ್ಮೆ",
        score: 2,
      },
      {
        label_en: "No, not much",
        label_kn: "ಇಲ್ಲ, ಅಷ್ಟೊಂದು ಇಲ್ಲ",
        score: 1,
      },
      {
        label_en: "No, not at all",
        label_kn: "ಇಲ್ಲ, ಎಂದಿಗೂ ಇಲ್ಲ",
        score: 0,
      },
    ],
  },

  {
    id: 6,
    question_en: "Things have been getting on top of me:",
    question_kn: "ವಿಷಯಗಳು ನನ್ನ ನಿಯಂತ್ರಣ ಮೀರಿ ಹೋಗುತ್ತಿವೆ ಎಂಬ ಭಾವನೆ ಮೂಡುತ್ತಿದೆ:",
    options: [
      {
        label_en: "Yes, most of the time I haven't been able to cope at all",
        label_kn:
          "ಹೌದು, ಹೆಚ್ಚಿನ ಸಮಯದಲ್ಲಿ ನನಗೆ ಯಾವುದನ್ನೂ ನಿಭಾಯಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ",
        score: 3,
      },
      {
        label_en: "Yes, sometimes I haven't been coping as well as usual",
        label_kn: "ಹೌದು, ಕೆಲವೊಮ್ಮೆ ನಾನು ಮೊದಲಿನಂತೆ ನಿಭಾಯಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ",
        score: 2,
      },
      {
        label_en: "No, most of the time I have coped quite well",
        label_kn: "ಇಲ್ಲ, ಹೆಚ್ಚಿನ ಸಮಯದಲ್ಲಿ ನಾನು ಚೆನ್ನಾಗಿಯೇ ನಿಭಾಯಿಸುತ್ತಿದ್ದೇನೆ",
        score: 1,
      },
      {
        label_en: "No, I have been coping as well as ever",
        label_kn: "ಇಲ್ಲ, ನಾನು ಯಾವಾಗಲೂ ಹೇಗೋ ಹಾಗೆಯೇ ನಿಭಾಯಿಸುತ್ತಿದ್ದೇನೆ",
        score: 0,
      },
    ],
  },

  {
    id: 7,
    question_en: "I have been so unhappy that I have had difficulty sleeping:",
    question_kn:
      "ನಾನು ಎಷ್ಟು ದುಃಖದಲ್ಲಿದ್ದೇನೆಂದರೆ ನನಗೆ ನಿದ್ರೆ ಮಾಡಲು ಕಷ್ಟವಾಗುತ್ತಿದೆ:",
    options: [
      {
        label_en: "Yes, most of the time",
        label_kn: "ಹೌದು, ಹೆಚ್ಚಿನ ಸಮಯದಲ್ಲಿ",
        score: 3,
      },
      {
        label_en: "Yes, sometimes",
        label_kn: "ಹೌದು, ಕೆಲವೊಮ್ಮೆ",
        score: 2,
      },
      {
        label_en: "Not very often",
        label_kn: "ಅಷ್ಟೊಂದು ಹೆಚ್ಚಾಗಿ ಅಲ್ಲ",
        score: 1,
      },
      {
        label_en: "No, not at all",
        label_kn: "ಇಲ್ಲ, ಎಂದಿಗೂ ಇಲ್ಲ",
        score: 0,
      },
    ],
  },

  {
    id: 8,
    question_en: "I have felt sad or miserable:",
    question_kn: "ನನಗೆ ದುಃಖ ಅಥವಾ ಬೇಸರದ ಭಾವನೆ ಮೂಡಿದೆ:",
    options: [
      {
        label_en: "Yes, most of the time",
        label_kn: "ಹೌದು, ಹೆಚ್ಚಿನ ಸಮಯದಲ್ಲಿ",
        score: 3,
      },
      {
        label_en: "Yes, quite often",
        label_kn: "ಹೌದು, ಸಾಕಷ್ಟು ಬಾರಿ",
        score: 2,
      },
      {
        label_en: "Not very often",
        label_kn: "ಅಷ್ಟೊಂದು ಹೆಚ್ಚಾಗಿ ಅಲ್ಲ",
        score: 1,
      },
      {
        label_en: "No, not at all",
        label_kn: "ಇಲ್ಲ, ಎಂದಿಗೂ ಇಲ್ಲ",
        score: 0,
      },
    ],
  },

  {
    id: 9,
    question_en: "I have been so unhappy that I have been crying:",
    question_kn: "ನಾನು ಎಷ್ಟು ಅತೃಪ್ತಿಯಲ್ಲಿದ್ದೇನೆಂದರೆ ನಾನು ಅಳುತ್ತಿರುತ್ತೇನೆ:",
    options: [
      {
        label_en: "Yes, most of the time",
        label_kn: "ಹೌದು, ಹೆಚ್ಚಿನ ಸಮಯದಲ್ಲಿ",
        score: 3,
      },
      {
        label_en: "Yes, quite often",
        label_kn: "ಹೌದು, ಸಾಕಷ್ಟು ಬಾರಿ",
        score: 2,
      },
      {
        label_en: "Only occasionally",
        label_kn: "ಕೇವಲ ಅಪರೂಪವಾಗಿ",
        score: 1,
      },
      {
        label_en: "No, never",
        label_kn: "ಇಲ್ಲ, ಎಂದಿಗೂ ಇಲ್ಲ",
        score: 0,
      },
    ],
  },

  {
    id: 10,
    question_en: "The thought of harming myself has occurred to me:",
    question_kn: "ನನ್ನನ್ನೇ ಹಾನಿ ಮಾಡಿಕೊಳ್ಳುವ ಆಲೋಚನೆ ನನ್ನ ಮನಸ್ಸಿಗೆ ಬಂದಿದೆ:",
    options: [
      {
        label_en: "Yes, quite often",
        label_kn: "ಹೌದು, ಸಾಕಷ್ಟು ಬಾರಿ",
        score: 3,
      },
      {
        label_en: "Sometimes",
        label_kn: "ಕೆಲವೊಮ್ಮೆ",
        score: 2,
      },
      {
        label_en: "Hardly ever",
        label_kn: "ಬಹಳ ಅಪರೂಪವಾಗಿ",
        score: 1,
      },
      {
        label_en: "Never",
        label_kn: "ಎಂದಿಗೂ ಇಲ್ಲ",
        score: 0,
      },
    ],
  },
];

export default questions;
