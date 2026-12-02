import type { Lang } from "./model";
export type Article = {
  id: string;
  category: string;
  categoryKn: string;
  title: string;
  titleKn: string;
  intro: string;
  introKn: string;
  sections: string[][];
  source: string;
  sourceName: string;
  art: number;
};
export const fertilitySafetyNotice = [
  "Fertile-window predictions are estimates. No date is guaranteed safe or unsafe for pregnancy. Cycle tracking is not contraception.",
  "ಫಲವತ್ತತೆಯ ಅವಧಿ ಒಂದು ಅಂದಾಜು ಮಾತ್ರ. ಯಾವುದೇ ದಿನ ಗರ್ಭಧಾರಣೆಗೆ ಖಚಿತವಾಗಿ ಸುರಕ್ಷಿತ ಅಥವಾ ಅಸುರಕ್ಷಿತ ಎಂದು ಹೇಳಲಾಗುವುದಿಲ್ಲ. ಚಕ್ರದ ದಾಖಲೆ ಗರ್ಭನಿರೋಧಕ ವಿಧಾನವಲ್ಲ.",
] as const;
export const fertilitySafetyGuide: Article = {
  id: "fertility-and-safe-sex-awareness",
  category: "Fertility Awareness",
  categoryKn: "ಫಲವತ್ತತೆಯ ಅರಿವು",
  title: "Fertility & Safe Sex Awareness",
  titleKn: "ಫಲವತ್ತತೆ ಮತ್ತು ಸುರಕ್ಷಿತ ಲೈಂಗಿಕತೆಯ ಅರಿವು",
  intro: "Understand pregnancy chances around ovulation, read your fertility calendar, and learn how contraception, condoms, and STI prevention work together.",
  introKn: "ಅಂಡೋತ್ಪತ್ತಿಯ ಸಮಯದ ಗರ್ಭಧಾರಣೆಯ ಸಾಧ್ಯತೆ, ಫಲವತ್ತತೆಯ ಕ್ಯಾಲೆಂಡರ್, ಗರ್ಭನಿರೋಧಕಗಳು, ಕಾಂಡೋಮ್‌ಗಳು ಮತ್ತು ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ ಸೋಂಕುಗಳ ತಡೆಗಟ್ಟುವಿಕೆ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ.",
  art: 2,
  sections: [
    [
      "The fertile window", "ಫಲವತ್ತತೆಯ ಅವಧಿ",
      "Sperm can survive for up to five days, while an egg usually survives for about 12–24 hours after release. RituSense therefore highlights the five days before estimated ovulation and the estimated ovulation day itself. These dates do not confirm when an egg was released.",
      "ವೀರ್ಯಾಣು ಐದು ದಿನಗಳವರೆಗೆ ಬದುಕಬಲ್ಲದು. ಅಂಡಾಣು ಬಿಡುಗಡೆಯಾದ ನಂತರ ಸಾಮಾನ್ಯವಾಗಿ ಸುಮಾರು 12–24 ಗಂಟೆ ಜೀವಿಸುತ್ತದೆ. ಆದ್ದರಿಂದ ರಿತುಸೆನ್ಸ್ ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿಯ ಹಿಂದಿನ ಐದು ದಿನಗಳು ಮತ್ತು ಅಂಡೋತ್ಪತ್ತಿಯ ಅಂದಾಜು ದಿನವನ್ನು ಗುರುತಿಸುತ್ತದೆ. ಇವು ಅಂಡಾಣು ಬಿಡುಗಡೆಯ ದಿನವನ್ನು ಖಚಿತಪಡಿಸುವುದಿಲ್ಲ.",
    ],
    [
      "Pregnancy chances across the cycle", "ಚಕ್ರದ ವಿವಿಧ ಹಂತಗಳಲ್ಲಿ ಗರ್ಭಧಾರಣೆಯ ಸಾಧ್ಯತೆ",
      "Without contraception, pregnancy is generally most likely from sex in the day or two before ovulation, and is also possible on the day of ovulation. The chance is lower away from actual ovulation, but its timing can shift even in regular cycles. Sex during a period or outside a predicted window can still lead to pregnancy. A calendar cannot give you a personal probability.",
      "ಗರ್ಭನಿರೋಧಕವನ್ನು ಬಳಸದೆ ಅಂಡೋತ್ಪತ್ತಿಯ ಹಿಂದಿನ ಒಂದು ಅಥವಾ ಎರಡು ದಿನಗಳಲ್ಲಿ ಲೈಂಗಿಕ ಸಂಪರ್ಕ ಹೊಂದಿದರೆ ಗರ್ಭಧಾರಣೆಯ ಸಾಧ್ಯತೆ ಸಾಮಾನ್ಯವಾಗಿ ಹೆಚ್ಚು. ಅಂಡೋತ್ಪತ್ತಿಯ ದಿನವೂ ಗರ್ಭಧಾರಣೆ ಸಾಧ್ಯ. ಇತರ ಸಮಯದಲ್ಲಿ ಸಾಧ್ಯತೆ ಕಡಿಮೆ ಇದ್ದರೂ, ನಿಯಮಿತ ಚಕ್ರದಲ್ಲಿಯೂ ಅಂಡೋತ್ಪತ್ತಿಯ ಸಮಯ ಬದಲಾಗಬಹುದು. ಮುಟ್ಟಿನ ಸಮಯದಲ್ಲಿ ಅಥವಾ ಅಂದಾಜು ಅವಧಿಯ ಹೊರಗೂ ಗರ್ಭಧಾರಣೆ ಸಾಧ್ಯ. ಕ್ಯಾಲೆಂಡರ್ ವೈಯಕ್ತಿಕ ಸಾಧ್ಯತೆಯನ್ನು ಖಚಿತವಾಗಿ ತಿಳಿಸಲಾರದು.",
    ],
    [
      "Safe sex: contraception and condoms", "ಸುರಕ್ಷಿತ ಲೈಂಗಿಕತೆ: ಗರ್ಭನಿರೋಧಕಗಳು ಮತ್ತು ಕಾಂಡೋಮ್‌ಗಳು",
      "Contraceptive pills, implants, and intrauterine devices (IUDs) help prevent pregnancy, but do not protect against sexually transmitted infections (STIs). Use a new condom correctly from start to finish each time you have sex. Condoms reduce the risk of pregnancy and many STIs, but do not eliminate all risk. A condom can be used alongside another contraceptive method.",
      "ಗರ್ಭನಿರೋಧಕ ಮಾತ್ರೆಗಳು, ಇಂಪ್ಲಾಂಟ್‌ಗಳು ಮತ್ತು ಗರ್ಭಾಶಯದ ಒಳಗೆ ಇರಿಸುವ ಸಾಧನಗಳು (IUD) ಗರ್ಭಧಾರಣೆ ತಡೆಯಲು ನೆರವಾಗುತ್ತವೆ. ಆದರೆ ಇವು ಲೈಂಗಿಕವಾಗಿ ಹರಡುವ ಸೋಂಕುಗಳಿಂದ (STI) ರಕ್ಷಿಸುವುದಿಲ್ಲ. ಪ್ರತಿ ಬಾರಿ ಲೈಂಗಿಕ ಸಂಪರ್ಕದ ಆರಂಭದಿಂದ ಅಂತ್ಯದವರೆಗೆ ಹೊಸ ಕಾಂಡೋಮ್ ಅನ್ನು ಸರಿಯಾಗಿ ಬಳಸಿ. ಕಾಂಡೋಮ್‌ಗಳು ಗರ್ಭಧಾರಣೆ ಮತ್ತು ಹಲವು ಸೋಂಕುಗಳ ಅಪಾಯವನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತವೆ, ಆದರೆ ಸಂಪೂರ್ಣವಾಗಿ ನಿವಾರಿಸುವುದಿಲ್ಲ. ಇತರ ಗರ್ಭನಿರೋಧಕ ವಿಧಾನದ ಜೊತೆಯಲ್ಲಿಯೂ ಕಾಂಡೋಮ್ ಬಳಸಬಹುದು.",
    ],
    [
      "Reading your fertility calendar", "ಫಲವತ್ತತೆಯ ಕ್ಯಾಲೆಂಡರ್ ಓದುವುದು",
      "Log a period start date, then open your fertility calendar. Green shading marks estimated fertile days; purple shading marks estimated ovulation. Select a date to read its label. An unmarked date is not a safe-day signal, and the calendar says nothing about STI risk.",
      "ಮುಟ್ಟಿನ ಆರಂಭದ ದಿನಾಂಕ ದಾಖಲಿಸಿ, ನಂತರ ಫಲವತ್ತತೆಯ ಕ್ಯಾಲೆಂಡರ್ ತೆರೆಯಿರಿ. ಹಸಿರು ಬಣ್ಣ ಅಂದಾಜು ಫಲವತ್ತತೆಯ ದಿನಗಳನ್ನು, ನೇರಳೆ ಬಣ್ಣ ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ. ವಿವರ ನೋಡಲು ದಿನಾಂಕ ಆರಿಸಿ. ಬಣ್ಣವಿಲ್ಲದ ದಿನ ಸುರಕ್ಷಿತ ದಿನ ಎಂದಲ್ಲ. ಕ್ಯಾಲೆಂಡರ್ ಲೈಂಗಿಕ ಸೋಂಕಿನ ಅಪಾಯವನ್ನು ತಿಳಿಸುವುದಿಲ್ಲ.",
    ],
    [
      "Practical tips for protection", "ರಕ್ಷಣೆಗಾಗಿ ಸರಳ ಸಲಹೆಗಳು",
      "Discuss consent, protection, and STI testing with your partner. STIs can have no symptoms, and their risk does not depend on cycle phase. A sexual-health clinic can advise on testing and contraception that suits you. If a condom breaks or you have unprotected sex and want to avoid pregnancy, ask a pharmacist or clinician about emergency contraception as soon as possible; do not wait for a calendar prediction.",
      "ಪರಸ್ಪರ ಒಪ್ಪಿಗೆ, ರಕ್ಷಣೆ ಮತ್ತು ಲೈಂಗಿಕ ಸೋಂಕಿನ ಪರೀಕ್ಷೆಯ ಬಗ್ಗೆ ಸಂಗಾತಿಯೊಂದಿಗೆ ಮಾತನಾಡಿ. ಸೋಂಕಿಗೆ ಲಕ್ಷಣಗಳಿಲ್ಲದಿರಬಹುದು; ಅದರ ಅಪಾಯ ಚಕ್ರದ ಹಂತವನ್ನು ಅವಲಂಬಿಸಿಲ್ಲ. ನಿಮಗೆ ಸೂಕ್ತವಾದ ಪರೀಕ್ಷೆ ಮತ್ತು ಗರ್ಭನಿರೋಧಕದ ಬಗ್ಗೆ ಆರೋಗ್ಯ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ. ಕಾಂಡೋಮ್ ಹರಿದರೆ ಅಥವಾ ಅಸುರಕ್ಷಿತ ಲೈಂಗಿಕ ಸಂಪರ್ಕವಾದರೆ ಮತ್ತು ಗರ್ಭಧಾರಣೆಯನ್ನು ತಪ್ಪಿಸಲು ಬಯಸಿದರೆ, ತುರ್ತು ಗರ್ಭನಿರೋಧಕದ ಬಗ್ಗೆ ಆದಷ್ಟು ಬೇಗ ಔಷಧಿಕಾರರು ಅಥವಾ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ. ಕ್ಯಾಲೆಂಡರ್ ಅಂದಾಜಿಗಾಗಿ ಕಾಯಬೇಡಿ.",
    ],
  ],
  source: "https://www.who.int/news-room/fact-sheets/detail/condoms",
  sourceName: "World Health Organization · Condoms",
};
export const articles: Article[] = [
  {
    id: "your-cycle-in-four-phases",
    category: "Menstrual Health",
    categoryKn: "ಮುಟ್ಟಿನ ಆರೋಗ್ಯ",
    title: "Your cycle, in four phases",
    titleKn: "ನಿಮ್ಮ ಚಕ್ರದ ನಾಲ್ಕು ಹಂತಗಳು",
    intro:
      "A gentle introduction to the rhythm of your menstrual cycle, from one period to the next.",
    introKn: "ಒಂದು ಮುಟ್ಟಿನಿಂದ ಮುಂದಿನ ಮುಟ್ಟಿನವರೆಗೆ ನಿಮ್ಮ ದೇಹದ ಬದಲಾವಣೆಗಳ ಪರಿಚಯ.",
    art: 0,
    sections: [
      [
        "A beginning, not a reset",
        "ಚಕ್ರದ ಆರಂಭ",
        "The first day of menstrual bleeding is day one of a new cycle. The uterine lining sheds during your period. Count cycle length from this start date to the start of your next period.",
        "ಮುಟ್ಟಿನ ರಕ್ತಸ್ರಾವದ ಮೊದಲ ದಿನವೇ ಹೊಸ ಚಕ್ರದ ಮೊದಲ ದಿನ. ಈ ಸಮಯದಲ್ಲಿ ಗರ್ಭಾಶಯದ ಒಳಪದರ ಹೊರಬರುತ್ತದೆ. ಎರಡು ಮುಟ್ಟಿನ ಆರಂಭಗಳ ನಡುವಿನ ದಿನಗಳು ಚಕ್ರದ ಉದ್ದ.",
      ],
      [
        "The middle of your cycle",
        "ಚಕ್ರದ ಮಧ್ಯಭಾಗ",
        "The follicular phase begins on day one and overlaps your period. A follicle develops in an ovary. Ovulation is the release of an egg; it does not always happen on day 14.",
        "ಫಾಲಿಕ್ಯುಲರ್ ಹಂತ ಮೊದಲ ದಿನದಿಂದಲೇ ಆರಂಭವಾಗುತ್ತದೆ. ಅಂಡಾಶಯದಲ್ಲಿ ಕೋಶಕ ಬೆಳೆಯುತ್ತದೆ. ಅಂಡಾಣು ಬಿಡುಗಡೆಯೇ ಅಂಡೋತ್ಪತ್ತಿ; ಇದು ಯಾವಾಗಲೂ 14ನೇ ದಿನ ನಡೆಯುವುದಿಲ್ಲ.",
      ],
      [
        "After ovulation",
        "ಅಂಡೋತ್ಪತ್ತಿಯ ನಂತರ",
        "During the luteal phase, progesterone helps maintain the uterine lining. If pregnancy does not occur, hormone levels fall and another period begins. Your timing can vary from cycle to cycle.",
        "ಲೂಟಿಯಲ್ ಹಂತದಲ್ಲಿ ಪ್ರೊಜೆಸ್ಟೆರಾನ್ ಗರ್ಭಾಶಯದ ಒಳಪದರವನ್ನು ಕಾಪಾಡುತ್ತದೆ. ಗರ್ಭಧಾರಣೆಯಾಗದಿದ್ದರೆ ಹಾರ್ಮೋನ್ ಮಟ್ಟ ಕಡಿಮೆಯಾಗಿ ಮುಂದಿನ ಮುಟ್ಟು ಆರಂಭವಾಗುತ್ತದೆ.",
      ],
    ],
    source: "https://womenshealth.gov/menstrual-cycle/your-menstrual-cycle",
    sourceName: "Office on Women’s Health",
  },
  {
    id: "understanding-ovulation",
    category: "Ovulation",
    categoryKn: "ಅಂಡೋತ್ಪತ್ತಿ",
    title: "Understanding your ovulation window",
    titleKn: "ಅಂಡೋತ್ಪತ್ತಿಯ ಅವಧಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ",
    intro: "What a calendar estimate can tell you, and what it cannot.",
    introKn: "ಕ್ಯಾಲೆಂಡರ್ ಅಂದಾಜಿನ ಉಪಯೋಗ ಮತ್ತು ಮಿತಿಗಳನ್ನು ತಿಳಿಯಿರಿ.",
    art: 1,
    sections: [
      [
        "An estimate, not a measurement",
        "ಇದು ಅಂದಾಜು ಮಾತ್ರ",
        "Ovulation is the release of an egg from an ovary. A calendar calculator works backwards from an expected next period, using an assumed luteal phase. It does not measure hormone levels or confirm egg release.",
        "ಅಂಡಾಶಯದಿಂದ ಅಂಡಾಣು ಬಿಡುಗಡೆಯಾಗುವುದೇ ಅಂಡೋತ್ಪತ್ತಿ. ಕ್ಯಾಲೆಂಡರ್ ಮುಂದಿನ ಮುಟ್ಟಿನ ಅಂದಾಜಿನ ಆಧಾರದ ಮೇಲೆ ಲೆಕ್ಕ ಹಾಕುತ್ತದೆ. ಇದು ಹಾರ್ಮೋನ್ ಮಟ್ಟವನ್ನು ಅಳೆಯುವುದಿಲ್ಲ.",
      ],
      [
        "Try a 30-day example",
        "30 ದಿನದ ಉದಾಹರಣೆ",
        "With a 30-day cycle and a 14-day luteal assumption, 30 − 14 = 16. Day 16 is the estimated ovulation day. Add 15 calendar days to the period start because the first day is already day one.",
        "30 ದಿನದ ಚಕ್ರ ಮತ್ತು 14 ದಿನದ ಲೂಟಿಯಲ್ ಹಂತದಲ್ಲಿ 30 − 14 = 16. ಅಂದಾಜು ಅಂಡೋತ್ಪತ್ತಿ ದಿನ 16. ಮೊದಲ ದಿನವನ್ನು ಈಗಾಗಲೇ ಎಣಿಸಿರುವುದರಿಂದ ಆರಂಭದ ದಿನಕ್ಕೆ 15 ದಿನ ಸೇರಿಸಿ.",
      ],
    ],
    source: "https://womenshealth.gov/ovulation-calculator",
    sourceName: "Office on Women’s Health",
  },
  {
    id: "fertility-awareness",
    category: "Fertility Awareness",
    categoryKn: "ಫಲವತ್ತತೆಯ ಅರಿವು",
    title: "Fertility awareness, with perspective",
    titleKn: "ಫಲವತ್ತತೆಯ ಅರಿವು ಮತ್ತು ಮಿತಿಗಳು",
    intro:
      "Understand the difference between a possible fertile window and a certainty.",
    introKn: "ಫಲವತ್ತತೆಯ ಸಂಭವನೀಯ ಸಮಯ ಮತ್ತು ಅದರ ಮಿತಿಗಳನ್ನು ತಿಳಿಯಿರಿ.",
    art: 2,
    sections: [
      [
        "A window of possibility",
        "ಸಂಭವನೀಯ ಅವಧಿ",
        "Sperm can survive for several days, while an egg survives for a much shorter time after ovulation. This is why the estimated fertile window includes the five days before estimated ovulation and the estimated day itself.",
        "ವೀರ್ಯಾಣು ಕೆಲವು ದಿನ ಬದುಕಬಲ್ಲದು. ಅಂಡೋತ್ಪತ್ತಿಯ ನಂತರ ಅಂಡಾಣುವಿನ ಆಯುಷ್ಯ ಕಡಿಮೆ. ಆದ್ದರಿಂದ ಅಂದಾಜು ಫಲವತ್ತತೆಯ ಅವಧಿಯಲ್ಲಿ ಹಿಂದಿನ ಐದು ದಿನಗಳು ಮತ್ತು ಅಂಡೋತ್ಪತ್ತಿಯ ದಿನ ಸೇರಿವೆ.",
      ],
      [
        "Timing is individual",
        "ಸಮಯ ವೈಯಕ್ತಿಕ",
        "Cycles can change, and even regular cycles do not guarantee predictable ovulation. Calendar estimates alone are not reliable contraception. A clinician can help you explore fertility awareness or contraception options that fit your needs.",
        "ಚಕ್ರದ ಸಮಯ ಬದಲಾಗಬಹುದು. ನಿಯಮಿತ ಚಕ್ರವಿದ್ದರೂ ಅಂಡೋತ್ಪತ್ತಿಯ ದಿನ ಖಚಿತವಲ್ಲ. ಕ್ಯಾಲೆಂಡರ್ ಅಂದಾಜನ್ನು ಮಾತ್ರ ಗರ್ಭನಿರೋಧಕವಾಗಿ ಬಳಸಬೇಡಿ. ವೈದ್ಯರಿಂದ ಸಲಹೆ ಪಡೆಯಿರಿ.",
      ],
    ],
    source: "https://womenshealth.gov/ovulation-calculator",
    sourceName: "Office on Women’s Health",
  },
  {
    id: "understanding-pcos",
    category: "PCOS",
    categoryKn: "ಪಿಸಿಓಎಸ್",
    title: "A thoughtful introduction to PCOS",
    titleKn: "ಪಿಸಿಓಎಸ್ ಕುರಿತು ಪರಿಚಯ",
    intro: "Explore PCOS without assumptions or self-diagnosis.",
    introKn: "ಸ್ವಯಂ ರೋಗನಿರ್ಣಯವಿಲ್ಲದೆ ಪಿಸಿಓಎಸ್ ಬಗ್ಗೆ ಕಲಿಯಿರಿ.",
    art: 3,
    sections: [
      [
        "What PCOS means",
        "ಪಿಸಿಓಎಸ್ ಎಂದರೇನು",
        "Polycystic ovary syndrome is a condition involving reproductive hormones. It can affect ovulation and may be associated with irregular periods, acne, or changes in hair growth. Experiences vary.",
        "ಪಿಸಿಓಎಸ್ ಸಂತಾನೋತ್ಪತ್ತಿ ಹಾರ್ಮೋನ್‌ಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಸ್ಥಿತಿ. ಇದು ಅಂಡೋತ್ಪತ್ತಿ ಮತ್ತು ಮುಟ್ಟಿನ ಕ್ರಮದ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರಬಹುದು. ಅನುಭವ ವ್ಯಕ್ತಿಯಿಂದ ವ್ಯಕ್ತಿಗೆ ಬದಲಾಗುತ್ತದೆ.",
      ],
      [
        "What tracking can do",
        "ದಾಖಲೆಯ ಉಪಯೋಗ",
        "A cycle diary can help you describe changes to a healthcare professional. An app, a single symptom, or an irregular cycle cannot diagnose PCOS. A clinician considers your history and appropriate tests.",
        "ಚಕ್ರದ ದಿನಚರಿ ಬದಲಾವಣೆಗಳನ್ನು ವೈದ್ಯರಿಗೆ ವಿವರಿಸಲು ಸಹಾಯಮಾಡುತ್ತದೆ. ಒಂದು ಲಕ್ಷಣ ಅಥವಾ ಆ್ಯಪ್ ಮೂಲಕ ಪಿಸಿಓಎಸ್ ನಿರ್ಣಯಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.",
      ],
    ],
    source: "https://womenshealth.gov/a-z-topics/polycystic-ovary-syndrome",
    sourceName: "Office on Women’s Health",
  },
  {
    id: "endometriosis-and-pain",
    category: "Endometriosis",
    categoryKn: "ಎಂಡೊಮೆಟ್ರಿಯೊಸಿಸ್",
    title: "When period pain needs a conversation",
    titleKn: "ಮುಟ್ಟಿನ ನೋವಿನ ಬಗ್ಗೆ ಯಾವಾಗ ಮಾತನಾಡಬೇಕು",
    intro:
      "Your pain deserves to be heard. Learn what to record and when to seek support.",
    introKn: "ನಿಮ್ಮ ನೋವಿನ ಬಗ್ಗೆ ದಾಖಲಿಸಿ ಮತ್ತು ಅಗತ್ಯವಿದ್ದಾಗ ಸಹಾಯ ಪಡೆಯಿರಿ.",
    art: 0,
    sections: [
      [
        "Understanding endometriosis",
        "ಎಂಡೊಮೆಟ್ರಿಯೊಸಿಸ್ ಅರಿವು",
        "Endometriosis involves tissue similar to the uterine lining growing outside the uterus. It can cause pelvic pain, painful periods, and other symptoms. Symptoms alone do not establish a diagnosis.",
        "ಗರ್ಭಾಶಯದ ಒಳಪದರದಂತಿರುವ ಅಂಗಾಂಶ ಹೊರಗೆ ಬೆಳೆಯುವ ಸ್ಥಿತಿಯೇ ಎಂಡೊಮೆಟ್ರಿಯೊಸಿಸ್. ಇದು ಶ್ರೋಣಿ ನೋವು ಮತ್ತು ನೋವಿನ ಮುಟ್ಟಿಗೆ ಕಾರಣವಾಗಬಹುದು. ಲಕ್ಷಣಗಳು ಮಾತ್ರ ರೋಗನಿರ್ಣಯವಲ್ಲ.",
      ],
      [
        "Prepare for a conversation",
        "ಸಮಾಲೋಚನೆಗೆ ತಯಾರಿ",
        "Record when pain happens, how long it lasts, and whether it interrupts sleep or daily activities. Seek medical advice when pain is persistent, worsening, or limiting your routine. Sudden severe pain needs urgent assessment.",
        "ನೋವಿನ ಸಮಯ, ಅವಧಿ ಮತ್ತು ದಿನನಿತ್ಯದ ಕೆಲಸದ ಮೇಲಿನ ಪರಿಣಾಮ ದಾಖಲಿಸಿ. ನೋವು ಹೆಚ್ಚಾದರೆ ಅಥವಾ ಮುಂದುವರೆದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ. ಹಠಾತ್ ತೀವ್ರ ನೋವಿಗೆ ತುರ್ತು ನೆರವು ಪಡೆಯಿರಿ.",
      ],
    ],
    source: "https://www.nhs.uk/conditions/endometriosis/",
    sourceName: "NHS",
  },
  {
    id: "everyday-period-care",
    category: "Period Hygiene",
    categoryKn: "ಮುಟ್ಟಿನ ನೈರ್ಮಲ್ಯ",
    title: "Everyday care during your period",
    titleKn: "ಮುಟ್ಟಿನ ದಿನಗಳ ಆರೈಕೆ",
    intro: "Simple, practical habits for comfort and menstrual hygiene.",
    introKn: "ಆರಾಮ ಮತ್ತು ನೈರ್ಮಲ್ಯಕ್ಕಾಗಿ ಸರಳ ಅಭ್ಯಾಸಗಳು.",
    art: 2,
    sections: [
      [
        "Choose what feels right",
        "ನಿಮಗೆ ಸೂಕ್ತವಾದ ಆಯ್ಕೆ",
        "Pads, tampons, cups, and period underwear offer different options. Choose a product you can use comfortably and follow its instructions for changing, cleaning, and disposal. Wash your hands before and after changing products.",
        "ಪ್ಯಾಡ್, ಟ್ಯಾಂಪಾನ್, ಕಪ್ ಮತ್ತು ಮುಟ್ಟಿನ ಒಳಉಡುಪುಗಳಲ್ಲಿ ಅನುಕೂಲಕರವಾದುದನ್ನು ಆರಿಸಿ. ಉತ್ಪನ್ನದ ಸೂಚನೆ ಅನುಸರಿಸಿ. ಬದಲಿಸುವ ಮೊದಲು ಮತ್ತು ನಂತರ ಕೈ ತೊಳೆಯಿರಿ.",
      ],
      [
        "Keep care gentle",
        "ಮೃದುವಾದ ಆರೈಕೆ",
        "Wash the external genital area gently. Avoid douching or scented products inside the vagina. Persistent itching, unusual discharge, or pain is a reason to speak to a healthcare professional.",
        "ಬಾಹ್ಯ ಜನನಾಂಗವನ್ನು ಮೃದುವಾಗಿ ತೊಳೆಯಿರಿ. ಯೋನಿಯೊಳಗೆ ಸುಗಂಧ ಉತ್ಪನ್ನಗಳನ್ನು ಬಳಸಬೇಡಿ. ನಿರಂತರ ತುರಿಕೆ, ಅಸಾಮಾನ್ಯ ಸ್ರಾವ ಅಥವಾ ನೋವು ಇದ್ದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      ],
    ],
    source: "https://www.cdc.gov/hygiene/about/menstrual-hygiene.html",
    sourceName: "CDC",
  },
  {
    id: "hormones-and-your-cycle",
    category: "Hormonal Health",
    categoryKn: "ಹಾರ್ಮೋನ್ ಆರೋಗ್ಯ",
    title: "The hormones behind your cycle",
    titleKn: "ನಿಮ್ಮ ಚಕ್ರದ ಹಾರ್ಮೋನ್‌ಗಳು",
    intro:
      "A simple guide to the signals that help coordinate a menstrual cycle.",
    introKn: "ಮುಟ್ಟಿನ ಚಕ್ರವನ್ನು ನಿಯಂತ್ರಿಸುವ ಸಂಕೇತಗಳ ಸರಳ ಪರಿಚಯ.",
    art: 1,
    sections: [
      [
        "Working together",
        "ಒಟ್ಟಿಗೆ ಕೆಲಸಮಾಡುವ ಹಾರ್ಮೋನ್‌ಗಳು",
        "Estrogen, progesterone, follicle-stimulating hormone, and luteinizing hormone work together during a cycle. Their changing levels help follicles grow, support ovulation, and prepare the uterine lining.",
        "ಈಸ್ಟ್ರೊಜೆನ್, ಪ್ರೊಜೆಸ್ಟೆರಾನ್, ಎಫ್‌ಎಸ್‌ಎಚ್ ಮತ್ತು ಎಲ್‌ಎಚ್ ಚಕ್ರದ ಸಮಯದಲ್ಲಿ ಒಟ್ಟಿಗೆ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ. ಇವು ಕೋಶಕ ಬೆಳವಣಿಗೆ ಮತ್ತು ಅಂಡೋತ್ಪತ್ತಿಗೆ ನೆರವಾಗುತ್ತವೆ.",
      ],
      [
        "Notice, without judging",
        "ತೀರ್ಮಾನಿಸದೆ ಗಮನಿಸಿ",
        "Energy, sleep, and mood can change for many reasons. Recording how you feel can reveal personal patterns, but a diary cannot measure your hormones or diagnose an imbalance.",
        "ಶಕ್ತಿ, ನಿದ್ರೆ ಮತ್ತು ಮನಸ್ಥಿತಿಗೆ ಹಲವು ಕಾರಣಗಳಿರಬಹುದು. ದಿನಚರಿ ವೈಯಕ್ತಿಕ ಮಾದರಿಗಳನ್ನು ತೋರಿಸಬಹುದು, ಆದರೆ ಹಾರ್ಮೋನ್ ಮಟ್ಟವನ್ನು ಅಳೆಯಲಾರದು.",
      ],
    ],
    source: "https://womenshealth.gov/menstrual-cycle/your-menstrual-cycle",
    sourceName: "Office on Women’s Health",
  },
  {
    id: "cycle-myths",
    category: "Myths vs Facts",
    categoryKn: "ಮಿಥ್ಯೆ ಮತ್ತು ಸತ್ಯ",
    title: "Not every cycle is 28 days",
    titleKn: "ಎಲ್ಲಾ ಚಕ್ರಗಳೂ 28 ದಿನಗಳಲ್ಲ",
    intro:
      "Make room for individual variation, and leave common cycle myths behind.",
    introKn:
      "ಚಕ್ರಗಳ ವೈಯಕ್ತಿಕ ವ್ಯತ್ಯಾಸ ಮತ್ತು ಸಾಮಾನ್ಯ ತಪ್ಪು ಕಲ್ಪನೆಗಳನ್ನು ತಿಳಿಯಿರಿ.",
    art: 3,
    sections: [
      [
        "Myth: day 14 is universal",
        "ಮಿಥ್ಯೆ: 14ನೇ ದಿನವೇ ಅಂಡೋತ್ಪತ್ತಿ",
        "Ovulation timing varies between people and between cycles. Day 14 is an illustrative estimate for a 28-day cycle with a 14-day luteal assumption, not a rule for everyone.",
        "ಅಂಡೋತ್ಪತ್ತಿಯ ಸಮಯ ವ್ಯಕ್ತಿ ಮತ್ತು ಚಕ್ರಕ್ಕೆ ತಕ್ಕಂತೆ ಬದಲಾಗುತ್ತದೆ. 14ನೇ ದಿನ ಎಂಬುದು ಒಂದು ಉದಾಹರಣೆ ಮಾತ್ರ, ಎಲ್ಲರಿಗೂ ನಿಯಮವಲ್ಲ.",
      ],
      [
        "Fact: your experience matters",
        "ಸತ್ಯ: ನಿಮ್ಮ ಅನುಭವ ಮುಖ್ಯ",
        "Your recorded dates give a more useful picture than comparing yourself with a textbook cycle. If bleeding or pain changes substantially, speak to a clinician rather than relying on a prediction.",
        "ಪಠ್ಯಪುಸ್ತಕದ ಚಕ್ರಕ್ಕೆ ಹೋಲಿಸುವುದಕ್ಕಿಂತ ನಿಮ್ಮ ದಾಖಲೆಗಳು ಹೆಚ್ಚು ಉಪಯುಕ್ತ. ರಕ್ತಸ್ರಾವ ಅಥವಾ ನೋವಿನಲ್ಲಿ ದೊಡ್ಡ ಬದಲಾವಣೆಯಾದರೆ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
      ],
    ],
    source: "https://womenshealth.gov/menstrual-cycle/your-menstrual-cycle",
    sourceName: "Office on Women’s Health",
  },
  fertilitySafetyGuide,
];
export const prompts = [
  ["What are the phases of my cycle?", "ಚಕ್ರದ ಹಂತಗಳು ಯಾವುವು?"],
  ["How is ovulation estimated?", "ಅಂಡೋತ್ಪತ್ತಿಯನ್ನು ಹೇಗೆ ಅಂದಾಜಿಸಲಾಗುತ್ತದೆ?"],
  ["Why does my cycle length vary?", "ಚಕ್ರದ ಉದ್ದ ಏಕೆ ಬದಲಾಗುತ್ತದೆ?"],
];
export function reply(q: string, lang: Lang) {
  const k = lang === "kn";
  const text = q.toLowerCase();
  if (
    /faint|passing out|severe pain|very heavy|emergency|ತೀವ್ರ ನೋವು|ಮೂರ್ಛೆ/.test(
      text,
    )
  )
    return {
      body: k
        ? "ಹಠಾತ್ ತೀವ್ರ ನೋವು, ಮೂರ್ಛೆ ಅಥವಾ ಅತಿಯಾದ ರಕ್ತಸ್ರಾವಕ್ಕೆ ತುರ್ತು ವೈದ್ಯಕೀಯ ನೆರವು ಪಡೆಯಿರಿ. ನಾನು ರೋಗನಿರ್ಣಯ ಮಾಡಲಾರೆ."
        : "Sudden severe pain, fainting, or very heavy bleeding can need urgent medical assessment. Please seek urgent medical care, or contact local emergency services if you feel unsafe. I cannot assess or diagnose your symptoms.",
      id: "",
    };
  if (/pregnant|pregnancy test|ಗರ್ಭಿಣಿ/.test(text))
    return {
      body: k
        ? "ಚಕ್ರದ ದಿನಾಂಕಗಳು ಗರ್ಭಧಾರಣೆಯನ್ನು ಖಚಿತಪಡಿಸಲಾರವು. ಗರ್ಭಧಾರಣೆ ಪರೀಕ್ಷೆಯ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ ಅಥವಾ ವೈದ್ಯರ ಸಲಹೆ ಪಡೆಯಿರಿ."
        : "Cycle dates and symptoms cannot confirm pregnancy. Use a pregnancy test according to its instructions, or speak with a healthcare professional for guidance.",
      id: "fertility-awareness",
    };
  let index = -1;
  if (/pcos|ಪಿಸಿಓಎಸ್/.test(text)) index = 3;
  else if (/endometr|pain|cramp|ನೋವು|ಸೆಳೆತ/.test(text)) index = 4;
  else if (/hygiene|pad|tampon|cup|ನೈರ್ಮಲ್ಯ/.test(text)) index = 5;
  else if (/fertil|conceiv|contracept|ಫಲವತ್ತ/.test(text)) index = 2;
  else if (/ovulat|estimate|ಅಂಡೋತ್ಪತ್ತಿ/.test(text)) index = 1;
  else if (/hormone|mood|energy|ಹಾರ್ಮೋನ್/.test(text)) index = 6;
  else if (/vary|irregular|different|length|ಬದಲಾಗ|ಉದ್ದ/.test(text)) index = 7;
  else if (/phase|cycle|period|menstru|ಚಕ್ರ|ಮುಟ್ಟು|ಹಂತ/.test(text)) index = 0;
  if (index < 0)
    return {
      body: k
        ? "ನನ್ನ ಜ್ಞಾನಕೋಶ ಮುಟ್ಟಿನ ಚಕ್ರ, ಅಂಡೋತ್ಪತ್ತಿ, ಫಲವತ್ತತೆ ಮತ್ತು ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳನ್ನು ಒಳಗೊಂಡಿದೆ. ಪ್ರಶ್ನೆಯನ್ನು ಈ ವಿಷಯಗಳಲ್ಲಿ ಒಂದಕ್ಕೆ ಮರುಹೊಂದಿಸಿ. ವೈಯಕ್ತಿಕ ಚಿಕಿತ್ಸೆಗಾಗಿ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ."
        : "My educational library covers cycle phases, ovulation, fertility awareness, period care, PCOS, and common symptoms. Try asking about one of these topics. I cannot diagnose symptoms or recommend medication.",
      id: "",
    };
  const a = articles[index];
  return { body: a.sections.map((s) => s[k ? 3 : 2]).join("\n\n"), id: a.id };
}
