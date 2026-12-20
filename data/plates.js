// Illustrative passenger registrations. Pair lists front then rear. A dash means no plate.
const plateData = {
  AD: [
    {
      "pair": "WW",
      "style": "mid",
      "number": "M 4281",
      "top": "",
      "bottom": "PRINCIPAT D’ANDORRA",
      "label": "Passenger",
      "note": "Compact white plate with a colored crest on the left and a tiny country name along the bottom."
    }
  ],
  AE: [
    {
      "pair": "WW",
      "style": "dubai",
      "number": "K  48216",
      "top": "",
      "bottom": "",
      "label": "Dubai",
      "note": "The Dubai wordmark and a letter distinguish this example. Other emirates use different logos, codes and colors."
    }
  ],
  AL: [
    {
      "pair": "WW",
      "style": "double",
      "number": "AB 482 RT",
      "top": "",
      "bottom": "",
      "label": "Modern series",
      "note": "Two blue ends, like Italy. Look for the dark eagle over AL on the left and a red ring on the right."
    }
  ],
  AR: [
    {
      "pair": "WW",
      "style": "merc",
      "number": "AE 482 KT",
      "top": "ARGENTINA",
      "bottom": "",
      "label": "Mercosur",
      "note": "A blue header above two letters, three digits and two more letters. Older plates are black with white characters."
    },
    {
      "pair": "KK",
      "style": "mid",
      "number": "KTR 482",
      "top": "ARGENTINA",
      "bottom": "",
      "label": "Earlier series",
      "note": "The older three-letter plate has a thin white frame and white lettering on a black field."
    }
  ],
  AS: [
    {
      "pair": "AA",
      "style": "samoa",
      "number": "4281",
      "top": "AMERICAN SAMOA",
      "bottom": "MOTU O FIAFIAGA",
      "label": "Fatu Rock series",
      "note": "A blue island scene and a short numeric serial are useful clues on this Pacific plate."
    }
  ],
  AT: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "W@428 RT",
      "top": "",
      "bottom": "",
      "label": "Vienna",
      "note": "Fine red stripes run along the top and bottom. A state crest follows the district letters. W means Vienna."
    }
  ],
  AU: [
    {
      "pair": "YY",
      "style": "nsw",
      "number": "KT 48 RV",
      "top": "",
      "bottom": "NSW",
      "label": "New South Wales",
      "note": "Black on yellow at both ends is a familiar NSW combination. White and personalized variants are common too."
    },
    {
      "pair": "WW",
      "style": "victoria",
      "number": "1KT 4RV",
      "top": "",
      "bottom": "VICTORIA • THE EDUCATION STATE",
      "label": "Victoria",
      "note": "Blue text on white with a narrow state slogan underneath. Check the first digit and mixed groups."
    },
    {
      "pair": "WW",
      "style": "queensland",
      "number": "482 KT6",
      "top": "",
      "bottom": "QUEENSLAND • SUNSHINE STATE",
      "label": "Queensland",
      "note": "Maroon lettering and a small slogan along the bottom. Older combinations often finish with three letters."
    },
    {
      "pair": "WW",
      "style": "wa",
      "number": "1KTR 482",
      "top": "WESTERN AUSTRALIA",
      "bottom": "",
      "label": "Western Australia",
      "note": "Look for a dark blue skyline strip across the top and blue characters on white."
    },
    {
      "pair": "WW",
      "style": "sa",
      "number": "S482 KTR",
      "top": "",
      "bottom": "SOUTH AUSTRALIA",
      "label": "South Australia",
      "note": "A common modern series begins with S, followed by three digits and three letters."
    }
  ],
  BA: [
    {
      "pair": "WW",
      "style": "band",
      "number": "K42-A-816",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Look for BIH on a blue strip. The serial uses letters shared by Latin and Cyrillic and does not identify the district."
    }
  ],
  BD: [
    {
      "pair": "WW",
      "style": "short",
      "number": "১২-৪৮২১",
      "top": "ঢাকা মেট্রো-গ",
      "bottom": "",
      "label": "Dhaka",
      "note": "Bengali text above Bengali numerals on a white private plate. Green backgrounds can indicate commercial vehicles."
    }
  ],
  BE: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "1-KTR-482",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "The lettering and border are both dark red. The small B sits under the EU stars."
    }
  ],
  BG: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "CA 4821 KT",
      "top": "",
      "bottom": "",
      "label": "Sofia",
      "note": "The BG strip and a block of four digits are useful together. CA is one of Sofia’s prefixes."
    }
  ],
  BM: [
    {
      "pair": "WW",
      "style": "long",
      "number": "42816",
      "top": "",
      "bottom": "",
      "label": "Private car",
      "note": "Look for a plain five-digit number, typically on a long white plate. Rentals and other classes can have letters."
    }
  ],
  BO: [
    {
      "pair": "WW",
      "style": "short",
      "number": "4281 KTR",
      "top": "BOLIVIA",
      "bottom": "",
      "label": "Passenger",
      "note": "Blue lettering and a blue frame around a compact white plate. The numbers precede the letters."
    }
  ],
  BR: [
    {
      "pair": "WW",
      "style": "merc",
      "number": "KTR4B82",
      "top": "BRASIL",
      "bottom": "",
      "label": "Mercosur",
      "note": "The fourth and sixth characters are digits with a letter between them. Look for BRASIL in the blue header."
    },
    {
      "pair": "SS",
      "style": "mid",
      "number": "KTR-4281",
      "top": "SP • CAMPINAS",
      "bottom": "",
      "label": "Earlier series",
      "note": "The older gray plate has three letters and four digits. The narrow top line can give the state and municipality."
    }
  ],
  BT: [
    {
      "pair": "RR",
      "style": "mid",
      "number": "BP-1-A4281",
      "top": "",
      "bottom": "",
      "label": "Private series",
      "note": "A striking red plate with white characters. BP is familiar on older private cars. Other registration series exist."
    }
  ],
  BW: [
    {
      "pair": "WY",
      "style": "long",
      "number": "B 428 KTR",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "B at the start, then three digits and three letters. Compare Kenya, where the K comes first."
    }
  ],
  CA: [
    {
      "pair": "WW",
      "style": "ontario",
      "number": "CKTR 482",
      "top": "ONTARIO",
      "bottom": "YOURS TO DISCOVER",
      "label": "Ontario",
      "note": "A blue serial and small crown on white. Ontario passenger cars usually carry both plates. Other provinces differ."
    },
    {
      "pair": "-W",
      "style": "alberta",
      "number": "KTR 4281",
      "top": "Alberta",
      "bottom": "Wild Rose Country",
      "label": "Alberta · earlier design",
      "note": "Red serial and a blue province name on this common Alberta design. Look for the rear plate only."
    },
    {
      "pair": "-W",
      "style": "quebec",
      "number": "K42 RTB",
      "top": "Québec",
      "bottom": "Je me souviens",
      "label": "Québec",
      "note": "Blue on white, with a small fleur-de-lis and French motto. Passenger cars generally have a rear plate only."
    },
    {
      "pair": "WW",
      "style": "bc",
      "number": "KT4 82R",
      "top": "Beautiful British Columbia",
      "bottom": "",
      "label": "British Columbia",
      "note": "Look for a small multicolored sun between dark blue groups. A front plate is common here."
    }
  ],
  CH: [
    {
      "pair": "WW",
      "style": "swiss",
      "number": "ZH 42816",
      "top": "",
      "bottom": "",
      "label": "Zürich",
      "note": "The small front lacks the rear shields. On the back, a Swiss cross and cantonal crest flank the number. ZH means Zürich."
    }
  ],
  CL: [
    {
      "pair": "WW",
      "style": "mid",
      "number": "KT·RV@48",
      "top": "",
      "bottom": "CHILE",
      "label": "Passenger",
      "note": "Four letters and two digits with CHILE below. The small central seal breaks up the serial."
    }
  ],
  CO: [
    {
      "pair": "YY",
      "style": "short",
      "number": "KTR@482",
      "top": "",
      "bottom": "BOGOTÁ D.C.",
      "label": "Private car",
      "note": "Compact and yellow on both ends with the registration municipality below. Public-service plates may be white."
    }
  ],
  CR: [
    {
      "pair": "WW",
      "style": "short",
      "number": "KTR 482",
      "top": "COSTA RICA",
      "bottom": "CENTROAMÉRICA",
      "label": "Passenger",
      "note": "A short white plate with dark letters and a blue country line. Older plates can have six numbers instead."
    }
  ],
  CW: [
    {
      "pair": "WW",
      "style": "island",
      "number": "A 42-81",
      "top": "CURAÇAO",
      "bottom": "DUSHI KÒRSOU",
      "label": "Island series",
      "note": "Look for island lettering and a short number. Curaçao has used several graphic designs and newer serial formats."
    }
  ],
  CX: [
    {
      "pair": "WW",
      "style": "mid",
      "number": "CI ◆ 4281",
      "top": "",
      "bottom": "",
      "label": "Illustrative format",
      "note": "Look for CI, a diamond and four digits. The colors shown here are tentative, so rely on the prefix."
    }
  ],
  CY: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "KTB 482",
      "top": "",
      "bottom": "",
      "label": "Since 2013",
      "note": "White on both ends with CY and small stacked date digits near the middle. Earlier cars often have a yellow rear."
    },
    {
      "pair": "WY",
      "style": "eu",
      "number": "KBA 482",
      "top": "",
      "bottom": "",
      "label": "Older series",
      "note": "A yellow rear paired with a white front is common in older coverage. The country strip can be absent."
    }
  ],
  CZ: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "4A2 8164",
      "top": "",
      "bottom": "",
      "label": "Prague",
      "note": "The first group often has a letter between two digits. A in this position indicates Prague."
    }
  ],
  DE: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "B@KT 4821",
      "top": "",
      "bottom": "",
      "label": "Berlin",
      "note": "A round registration seal follows the district code. Look for a second, colored inspection sticker on the rear. B indicates Berlin."
    }
  ],
  DK: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "KT 42 816",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "A thin red border surrounds black characters. A version without the blue EU band is also common."
    }
  ],
  DO: [
    {
      "pair": "WW",
      "style": "short",
      "number": "A428162",
      "top": "REPÚBLICA DOMINICANA",
      "bottom": "",
      "label": "Passenger example",
      "note": "An A followed by digits is a common car pattern. You may see only a rear plate in older street imagery."
    }
  ],
  EC: [
    {
      "pair": "WW",
      "style": "short",
      "number": "PBT-4821",
      "top": "ECUADOR",
      "bottom": "",
      "label": "Pichincha",
      "note": "The country name sits above the serial. The first letter can identify the province of registration. P is Pichincha."
    }
  ],
  EE: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "482 KTR",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Three digits come before the three letters. Compare the reverse order in Lithuania."
    }
  ],
  ES: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "4821 KTR",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Look for four digits first and three consonants last. The blue band reads E."
    }
  ],
  FI: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "KTR-482",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "FIN on the left and a hyphen between the letters and numbers. Older cars may lack the EU strip."
    }
  ],
  FO: [
    {
      "pair": "WW",
      "style": "band",
      "number": "KT 428",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Blue characters and a Faroese cross above FO. Two letters followed by three numbers make a short block."
    }
  ],
  FR: [
    {
      "pair": "WW",
      "style": "double",
      "number": "KT-482-RV",
      "top": "",
      "bottom": "",
      "label": "SIV series",
      "note": "Two blue bands flank a hyphenated serial. The right displays a regional logo and department number, which the owner can choose."
    }
  ],
  GB: [
    {
      "pair": "WY",
      "style": "long",
      "number": "KT24 RVB",
      "top": "",
      "bottom": "",
      "label": "Great Britain",
      "note": "White front, yellow rear. Look for two letters, two age digits and three letters. A left identifier is optional."
    }
  ],
  GE: [
    {
      "pair": "WW",
      "style": "band",
      "number": "KT-482-RV",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "The Georgian flag sits over GE in a blue band. Two hyphens divide the serial into three groups."
    }
  ],
  GH: [
    {
      "pair": "WW",
      "style": "ghana",
      "number": "GR 4281-19",
      "top": "",
      "bottom": "",
      "label": "Earlier series",
      "note": "On this common series the region comes first and the registration year last. A small flag and GH sit at the right."
    }
  ],
  GI: [
    {
      "pair": "WY",
      "style": "band",
      "number": "G 4821 K",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "A G prefix and GBZ strip help separate these white and yellow plates from British ones."
    }
  ],
  GL: [
    {
      "pair": "WW",
      "style": "greenland",
      "number": "GR 42 816",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Look for red edging and the GR prefix. Some Greenlandic series start with different letters, including GL."
    }
  ],
  GR: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "KTB-4821",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Look for GR and a block of three letters that have the same shapes in Greek and Latin."
    }
  ],
  GT: [
    {
      "pair": "WW",
      "style": "short",
      "number": "P482KTR",
      "top": "GUATEMALA",
      "bottom": "CENTRO AMÉRICA",
      "label": "Private car",
      "note": "A P starts the private series, followed by digits and then letters. Older designs can have a scenic background."
    }
  ],
  GU: [
    {
      "pair": "WW",
      "style": "guam",
      "number": "TM 4281",
      "top": "GUAM USA",
      "bottom": "TANO Y CHAMORRO",
      "label": "Tamuning example",
      "note": "Look for the stone and red flowers between the village code and digits. Guam uses plates on both ends."
    }
  ],
  HK: [
    {
      "pair": "WY",
      "style": "long",
      "number": "KT 4821",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "One or two letters followed by up to four digits. White at the front, yellow at the rear. Compact, stacked versions are common."
    }
  ],
  HR: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "ZG@4821-KT",
      "top": "",
      "bottom": "",
      "label": "Zagreb",
      "note": "Look for a red and white checkerboard between the city code and number. ZG points to Zagreb."
    }
  ],
  HU: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "AA@KT-482",
      "top": "",
      "bottom": "",
      "label": "Since 2022",
      "note": "A small crest divides the two pairs of letters. Earlier plates commonly show three letters and three digits."
    }
  ],
  ID: [
    {
      "pair": "WW",
      "style": "mid",
      "number": "B 4281 KTR",
      "top": "",
      "bottom": "08 • 28",
      "label": "Newer private series",
      "note": "Look for a smaller expiry line under the main serial. White plates began replacing the dark private series in 2022."
    },
    {
      "pair": "KK",
      "style": "mid",
      "number": "D 1482 RV",
      "top": "",
      "bottom": "07 • 23",
      "label": "Older private series",
      "note": "White on black with the small date line underneath. The initial D is associated with the Bandung area."
    }
  ],
  IE: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "241-D-4281",
      "top": "BAILE ÁTHA CLIATH",
      "bottom": "",
      "label": "Dublin",
      "note": "The first group gives the registration year and half-year. The county name appears in Irish above the serial."
    }
  ],
  IL: [
    {
      "pair": "YY",
      "style": "band",
      "number": "428-16-482",
      "top": "",
      "bottom": "",
      "label": "Eight-digit series",
      "note": "Yellow at both ends with a blue strip carrying a flag and IL. Older seven-digit plates also appear."
    }
  ],
  IM: [
    {
      "pair": "WY",
      "style": "man",
      "number": "KMN 482 T",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Look for MN or MAN in the lettering. The distinctive red side band with three legs is optional."
    }
  ],
  IN: [
    {
      "pair": "WW",
      "style": "india",
      "number": "MH 12 KT 4821",
      "top": "",
      "bottom": "",
      "label": "Pune",
      "note": "The first two letters are the state code. MH is Maharashtra. Private plates are usually white and commercial ones often yellow."
    }
  ],
  IS: [
    {
      "pair": "WW",
      "style": "flag",
      "number": "KT@R42",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Blue lettering, a small Icelandic cross on white and a central inspection sticker. There is no solid EU band."
    }
  ],
  IT: [
    {
      "pair": "WW",
      "style": "double",
      "number": "GK 482 RT",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Blue bands at both ends, usually without hyphens. The front is often shorter. The right can show a yellow year disc and province."
    }
  ],
  JE: [
    {
      "pair": "WY",
      "style": "long",
      "number": "J 48216",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "A J followed by digits on a white front and yellow rear is a good Jersey clue."
    }
  ],
  JO: [
    {
      "pair": "WW",
      "style": "jordan",
      "number": "24 - 48216",
      "top": "",
      "bottom": "",
      "label": "Private car",
      "note": "A white left panel identifies Jordan in Arabic and English. The number starts with a short code."
    }
  ],
  JP: [
    {
      "pair": "WW",
      "style": "japan",
      "number": "さ 48-21",
      "top": "品川  330",
      "bottom": "",
      "label": "Standard car",
      "note": "Green text on white. The small top row names the registering area. The rear has a seal over the upper-left bolt."
    },
    {
      "pair": "YY",
      "style": "japan",
      "number": "あ 42-81",
      "top": "札幌  580",
      "bottom": "",
      "label": "Kei car",
      "note": "Private kei cars often have compact yellow plates with black text. Some special designs are mostly white."
    }
  ],
  KE: [
    {
      "pair": "WY",
      "style": "long",
      "number": "KDT 482R",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "The K prefix is useful alongside a white front and yellow rear. Rear plates may be arranged on two lines."
    }
  ],
  KG: [
    {
      "pair": "WW",
      "style": "kyrgyz",
      "number": "482 KTR",
      "top": "",
      "bottom": "",
      "label": "Bishkek",
      "note": "A red flag and KG share the left block with a region code. Compare Kazakhstan, where the regional digits are on the right."
    }
  ],
  KH: [
    {
      "pair": "WW",
      "style": "short",
      "number": "2BK-4821",
      "top": "ភ្នំពេញ",
      "bottom": "PHNOM PENH",
      "label": "Phnom Penh",
      "note": "Blue serial, Khmer province name above and a smaller red place name below."
    }
  ],
  KR: [
    {
      "pair": "WW",
      "style": "korea",
      "number": "128가 4821",
      "top": "",
      "bottom": "",
      "label": "Newer passenger car",
      "note": "One Hangul character divides the number groups. Newer reflective plates can have a blue KOR strip on the left."
    }
  ],
  KZ: [
    {
      "pair": "WW",
      "style": "kazakh",
      "number": "482 KTR",
      "top": "",
      "bottom": "",
      "label": "Almaty",
      "note": "Kazakhstan’s flag and KZ sit on the left. A separate box on the right gives the region. 02 is Almaty city."
    }
  ],
  LA: [
    {
      "pair": "YY",
      "style": "short",
      "number": "ກຂ 4821",
      "top": "ກຳແພງນະຄອນ",
      "bottom": "",
      "label": "Private car",
      "note": "Black Lao script and digits on yellow. Look for a smaller province or city line above."
    }
  ],
  LB: [
    {
      "pair": "WW",
      "style": "band",
      "number": "B 428162",
      "top": "",
      "bottom": "",
      "label": "Beirut",
      "note": "The blue strip carries a cedar motif and Arabic script. B is associated with Beirut."
    }
  ],
  LI: [
    {
      "pair": "KK",
      "style": "lie",
      "number": "FL@42816",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "White on black with a small crown and crest after FL. The front is much smaller than the back."
    }
  ],
  LK: [
    {
      "pair": "WY",
      "style": "sri",
      "number": "WP CAB-4821",
      "top": "",
      "bottom": "",
      "label": "Older province series",
      "note": "White front and yellow rear. WP refers to Western Province. Newer registrations can omit the province."
    }
  ],
  LS: [
    {
      "pair": "WW",
      "style": "lesotho",
      "number": "A 4821 KT",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Blue characters and a large blue seal at the left. Look for the Basotho hat in the design."
    }
  ],
  LT: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "KTR 482",
      "top": "",
      "bottom": "",
      "label": "Established series",
      "note": "Three letters before three digits. Look for LT on the left. Newer issues may include a mounted knight."
    }
  ],
  LU: [
    {
      "pair": "YY",
      "style": "eu",
      "number": "KT 4821",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Yellow at both ends, with a blue L band. The two-letter, four-number pattern distinguishes it from many Dutch plates."
    }
  ],
  LV: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "KT-4821",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Two letters, a dash and up to four digits, with LV at the left."
    }
  ],
  MC: [
    {
      "pair": "WW",
      "style": "monaco",
      "number": "K428",
      "top": "",
      "bottom": "PRINCIPAUTÉ DE MONACO",
      "label": "Passenger",
      "note": "Short blue serial with a red and white shield. The larger rear has space for a country inscription."
    }
  ],
  ME: [
    {
      "pair": "WW",
      "style": "band",
      "number": "PG@KT 482",
      "top": "",
      "bottom": "",
      "label": "Podgorica",
      "note": "The left reads MNE. A gold crest sits between a two-letter area code and the remaining characters."
    }
  ],
  MG: [
    {
      "pair": "KK",
      "style": "long",
      "number": "4281 TAB",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "A group of digits before three letters, often white on a dark background. Reflective versions also exist."
    }
  ],
  MK: [
    {
      "pair": "WW",
      "style": "band",
      "number": "SK@4821 KT",
      "top": "",
      "bottom": "",
      "label": "Skopje",
      "note": "A red inset follows the city letters. Look for NMK on the left. Older plates may show MK."
    }
  ],
  MN: [
    {
      "pair": "WW",
      "style": "mongol",
      "number": "4821 УБА",
      "top": "",
      "bottom": "",
      "label": "Ulaanbaatar",
      "note": "Four digits followed by three Cyrillic letters. Look for the small red national symbol to the left."
    }
  ],
  MO: [
    {
      "pair": "KK",
      "style": "macau",
      "number": "MK-48-21",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "A dark background, light characters and pairs separated by hyphens. A stacked rear layout also appears."
    }
  ],
  MP: [
    {
      "pair": "WW",
      "style": "marianas",
      "number": "ADK 482",
      "top": "HAFA ADAI",
      "bottom": "C.N.M.I. • U.S.A.",
      "label": "Passenger",
      "note": "A round seal in the middle with blue lettering. The lower line identifies the Northern Mariana Islands."
    }
  ],
  MT: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "KTR 482",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Look for a single M under the stars and three letters followed by three numbers."
    }
  ],
  MX: [
    {
      "pair": "WW",
      "style": "mexico",
      "number": "KTR-482-A",
      "top": "JALISCO",
      "bottom": "MÉXICO",
      "label": "Jalisco example",
      "note": "Mexican designs differ by state and year. Look for the state name near an edge and a compact format."
    },
    {
      "pair": "WW",
      "style": "cdmx",
      "number": "K48-TRV",
      "top": "CIUDAD DE MÉXICO",
      "bottom": "CDMX",
      "label": "Mexico City example",
      "note": "A city-specific example. Watch for the CDMX lettering and light background. Plate graphics vary with the issue."
    }
  ],
  MY: [
    {
      "pair": "KK",
      "style": "malay",
      "number": "VKT 4821",
      "top": "",
      "bottom": "",
      "label": "Kuala Lumpur",
      "note": "White or silver on black. The first letter can indicate a registration area. V is associated with Kuala Lumpur."
    }
  ],
  NA: [
    {
      "pair": "YY",
      "style": "long",
      "number": "N 48216 W",
      "top": "",
      "bottom": "",
      "label": "Windhoek",
      "note": "Yellow at both ends. The N prefix is national, while the final letters identify the registering town. W means Windhoek."
    }
  ],
  NG: [
    {
      "pair": "WW",
      "style": "nigeria",
      "number": "ABC-482KT",
      "top": "FCT • ABUJA",
      "bottom": "FEDERAL REPUBLIC OF NIGERIA",
      "label": "Abuja example",
      "note": "Blue characters over a pale green map silhouette. The state or territory name is usually above the number."
    }
  ],
  NL: [
    {
      "pair": "YY",
      "style": "eu",
      "number": "K-482-RT",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Yellow on both ends with an NL strip. Hyphens break the serial into groups. Taxi plates may be light blue."
    }
  ],
  NO: [
    {
      "pair": "WW",
      "style": "band",
      "number": "KT 42816",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "The blue band has a Norwegian flag over N. Two letters are followed by five digits."
    }
  ],
  NP: [
    {
      "pair": "RR",
      "style": "short",
      "number": "बा १२ च ४८२१",
      "top": "",
      "bottom": "",
      "label": "Traditional private series",
      "note": "The traditional private plate uses light Devanagari characters on red. Newer embossed plates can look different."
    }
  ],
  NZ: [
    {
      "pair": "WW",
      "style": "nz",
      "number": "KTR482",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Large plain black lettering on white, with three letters and three digits. Older black plates still appear."
    }
  ],
  OM: [
    {
      "pair": "YY",
      "style": "oman",
      "number": "48216  KT",
      "top": "",
      "bottom": "",
      "label": "Private car",
      "note": "Yellow front and rear. A vertical divider separates the number from the Arabic country name on the right."
    }
  ],
  PA: [
    {
      "pair": "-W",
      "style": "short",
      "number": "KT 4821",
      "top": "PANAMÁ",
      "bottom": "",
      "label": "Passenger",
      "note": "Look at the rear for a single compact plate. The background design and colors have changed with the issue year."
    }
  ],
  PE: [
    {
      "pair": "WW",
      "style": "short",
      "number": "B4T-482",
      "top": "PERÚ",
      "bottom": "",
      "label": "Passenger",
      "note": "A small national flag and PERÚ sit above a hyphenated serial. Watch for a slim colored line across the top."
    }
  ],
  PH: [
    {
      "pair": "WW",
      "style": "short",
      "number": "KTR 4821",
      "top": "",
      "bottom": "",
      "label": "Newer series",
      "note": "A compact panel with three letters and four digits. Earlier cars often carry green characters on a lighter background."
    }
  ],
  PL: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "KR 4821T",
      "top": "",
      "bottom": "",
      "label": "Kraków",
      "note": "A two- or three-letter regional block comes first. KR is Kraków. PL is in the blue strip."
    }
  ],
  PR: [
    {
      "pair": "-W",
      "style": "puerto",
      "number": "KTR 482",
      "top": "PUERTO RICO",
      "bottom": "Isla del Encanto",
      "label": "Passenger",
      "note": "A rear-only example. Look for a short plate with island lettering and a small graphic between the groups."
    }
  ],
  PT: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "KT 48 RV",
      "top": "",
      "bottom": "",
      "label": "Since 2020",
      "note": "The newer series has two letters at each end. Older imagery often shows a yellow date strip on the right."
    },
    {
      "pair": "WW",
      "style": "date",
      "number": "48-KT-16",
      "top": "",
      "bottom": "",
      "label": "Older date strip",
      "note": "The yellow panel shows the vehicle’s first registration year and month. It is a strong clue on older imagery."
    }
  ],
  PY: [
    {
      "pair": "WW",
      "style": "merc",
      "number": "KTRV 482",
      "top": "PARAGUAY",
      "bottom": "",
      "label": "Mercosur",
      "note": "Four letters together followed by three digits below a blue header. Earlier plates can have red text."
    }
  ],
  QA: [
    {
      "pair": "WW",
      "style": "qatar",
      "number": "428162",
      "top": "",
      "bottom": "",
      "label": "Private car",
      "note": "A maroon band with the serrated flag edge runs down the left. The main number is all digits."
    }
  ],
  RO: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "B 482 KTR",
      "top": "",
      "bottom": "",
      "label": "Bucharest",
      "note": "B is Bucharest. Other counties use two letters. A three-letter group ends the plate."
    }
  ],
  RS: [
    {
      "pair": "WW",
      "style": "band",
      "number": "BG@482-KT",
      "top": "",
      "bottom": "",
      "label": "Belgrade",
      "note": "A Serbian shield sits after the area letters, with small Cyrillic text below. BG means Belgrade."
    }
  ],
  RU: [
    {
      "pair": "WW",
      "style": "russia",
      "number": "К 482 ВТ",
      "top": "",
      "bottom": "",
      "label": "Moscow",
      "note": "Look for a separate box with regional digits over RUS and a flag on the right. The letters resemble Latin shapes."
    }
  ],
  RW: [
    {
      "pair": "WY",
      "style": "long",
      "number": "RAD 482 K",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "A white front, yellow back and an R prefix. Compare the K in Kenya and U in Uganda."
    }
  ],
  SE: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "KTR 48B",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Three letters, then two digits and a letter or digit. The blue strip has a single S."
    }
  ],
  SG: [
    {
      "pair": "KK",
      "style": "malay",
      "number": "SKT 4821 R",
      "top": "",
      "bottom": "",
      "label": "Dark series",
      "note": "The serial typically begins with S and ends with a check letter. Light lettering on black is one common treatment."
    },
    {
      "pair": "WY",
      "style": "long",
      "number": "SJT 1482 B",
      "top": "",
      "bottom": "",
      "label": "Reflective series",
      "note": "A white front and yellow rear can also occur in Singapore. The final letter helps separate it from Hong Kong."
    }
  ],
  SI: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "LJ@KT-482",
      "top": "",
      "bottom": "",
      "label": "Ljubljana",
      "note": "A green border surrounds the white plate. A municipal crest follows the city code."
    }
  ],
  SK: [
    {
      "pair": "WW",
      "style": "eu",
      "number": "KT@482RV",
      "top": "",
      "bottom": "",
      "label": "National series",
      "note": "A small Slovak shield divides the serial. Recent combinations no longer reliably indicate the district."
    }
  ],
  SM: [
    {
      "pair": "WW",
      "style": "mid",
      "number": "K4281",
      "top": "",
      "bottom": "REPUBBLICA DI SAN MARINO",
      "label": "Passenger",
      "note": "Blue characters, a colorful crest and a fine country line on a short white plate."
    }
  ],
  SN: [
    {
      "pair": "WW",
      "style": "senegal",
      "number": "AA-482-RT",
      "top": "",
      "bottom": "",
      "label": "Newer series",
      "note": "Watch for a Senegal flag on blue at the left and a small region panel at the right. Older blue plates are very distinctive."
    },
    {
      "pair": "BB",
      "style": "long",
      "number": "DK 4281 RT",
      "top": "",
      "bottom": "",
      "label": "Older Dakar series",
      "note": "White characters on a blue field are common in older imagery. DK indicates Dakar."
    }
  ],
  ST: [
    {
      "pair": "KK",
      "style": "long",
      "number": "STP-42-81 RT",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "The STP letters and two pairs of numbers on black stand out. Some plates have fewer trailing letters."
    }
  ],
  SZ: [
    {
      "pair": "WW",
      "style": "hills",
      "number": "KSD 428 AH",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "Look for SD inside the first group and a faint landscape behind the blue characters. The last letter indicates a region."
    }
  ],
  TH: [
    {
      "pair": "WW",
      "style": "short",
      "number": "2กข 4821",
      "top": "",
      "bottom": "กรุงเทพมหานคร",
      "label": "Bangkok",
      "note": "The smaller lower line is the province. The larger row mixes Thai letters with Western digits."
    }
  ],
  TN: [
    {
      "pair": "KK",
      "style": "long",
      "number": "218 تونس 4281",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "White digits on black with the Arabic word for Tunisia dividing the number groups."
    }
  ],
  TR: [
    {
      "pair": "WW",
      "style": "band",
      "number": "34 KT 4821",
      "top": "",
      "bottom": "",
      "label": "Istanbul",
      "note": "Look for TR without EU stars. The first two digits indicate a province. 34 is Istanbul, 06 Ankara and 35 İzmir."
    }
  ],
  TW: [
    {
      "pair": "WW",
      "style": "mid",
      "number": "KTR-4821",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "A simple black-on-white design, often with three letters, a dash and four numbers. There is no colored country band."
    }
  ],
  UA: [
    {
      "pair": "WW",
      "style": "band",
      "number": "AA 4821 KT",
      "top": "",
      "bottom": "",
      "label": "Kyiv",
      "note": "The blue strip has a blue and yellow flag above UA. Four numbers sit between pairs of letters."
    }
  ],
  UG: [
    {
      "pair": "WY",
      "style": "long",
      "number": "UBK 482R",
      "top": "",
      "bottom": "",
      "label": "Passenger",
      "note": "The white and yellow pair is shared with Kenya and Rwanda. Look for the initial U."
    }
  ],
  US: [
    {
      "pair": "WW",
      "style": "california",
      "number": "8KTR482",
      "top": "California",
      "bottom": "dmv.ca.gov",
      "label": "California",
      "note": "Blue serial with red script on white. The standard passenger example has a front plate. US states differ."
    },
    {
      "pair": "-W",
      "style": "florida",
      "number": "KTR A82",
      "top": "MYFLORIDA.COM",
      "bottom": "SUNSHINE STATE",
      "label": "Florida",
      "note": "Green letters and a central orange graphic. A typical Florida passenger car has no front plate."
    },
    {
      "pair": "WW",
      "style": "newyork",
      "number": "KTR-4281",
      "top": "NEW YORK",
      "bottom": "EXCELSIOR",
      "label": "New York · Excelsior",
      "note": "Dark blue characters and a thin yellow stripe above a small skyline. Older golden yellow plates remain useful clues."
    },
    {
      "pair": "YY",
      "style": "gold",
      "number": "KTR-4281",
      "top": "NEW YORK",
      "bottom": "EMPIRE STATE",
      "label": "New York · Empire Gold",
      "note": "Dark blue on golden yellow at both ends. This older design stands out even through blur."
    },
    {
      "pair": "WW",
      "style": "texas",
      "number": "KTR-4281",
      "top": "TEXAS",
      "bottom": "The Lone Star State",
      "label": "Texas",
      "note": "Black serial on a plain white field with a star near the state name. Compare the red script on California plates."
    },
    {
      "pair": "-W",
      "style": "penn",
      "number": "KTR-4281",
      "top": "Pennsylvania",
      "bottom": "visitPA.com",
      "label": "Pennsylvania · earlier design",
      "note": "A familiar blue top band and yellow bottom band on a rear-only plate. Newer issues look different."
    },
    {
      "pair": "WW",
      "style": "washington",
      "number": "KTR4281",
      "top": "WASHINGTON",
      "bottom": "EVERGREEN STATE",
      "label": "Washington",
      "note": "Red state name above a blue serial and a pale mountain graphic. Passenger cars commonly have both plates."
    }
  ],
  UY: [
    {
      "pair": "WW",
      "style": "merc",
      "number": "SBT 4281",
      "top": "URUGUAY",
      "bottom": "",
      "label": "Montevideo",
      "note": "Three letters and four digits beneath the blue header. Initial S points to a Montevideo registration."
    }
  ],
  VI: [
    {
      "pair": "WW",
      "style": "virgin",
      "number": "TKT 482",
      "top": "VIRGIN ISLANDS",
      "bottom": "UNITED STATES",
      "label": "St Thomas",
      "note": "A scenic compact plate. T suggests St Thomas, C St Croix and J St John. Designs vary by series."
    }
  ],
  VN: [
    {
      "pair": "WW",
      "style": "viet",
      "number": "30K-482.16",
      "top": "",
      "bottom": "",
      "label": "Hanoi",
      "note": "A long plate and a two-line plate can occur on the same vehicle. A dot before the final two digits is a useful clue."
    }
  ],
  XK: [
    {
      "pair": "WW",
      "style": "band",
      "number": "01@482-KT",
      "top": "",
      "bottom": "",
      "label": "Pristina",
      "note": "RKS in a blue strip, then a two-digit regional code and a crest. 01 represents Pristina."
    }
  ],
  ZA: [
    {
      "pair": "WW",
      "style": "gp",
      "number": "KT 48 RV GP",
      "top": "",
      "bottom": "",
      "label": "Gauteng",
      "note": "South African designs vary by province. The blue letters and GP ending point to Gauteng."
    },
    {
      "pair": "WW",
      "style": "long",
      "number": "CAA 428-816",
      "top": "",
      "bottom": "",
      "label": "Cape Town",
      "note": "A Western Cape example with dark characters and a CAA prefix. You can also see the earlier CA prefix."
    }
  ],
};
