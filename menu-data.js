// Auto-generated restaurant configuration & menu catalog
window.SITE_CONFIG = {
  "slug": "ha-long-bay",
  "brandName": "Ha Long Bay",
  "brandShort": "Ha Long Bay",
  "city": "Göteborg",
  "address": "Lindholmspiren 9",
  "zipCity": "417 56 Göteborg",
  "phone": "072-006 47 38",
  "swish": "123 456 78 90",
  "instagram": "",
  "defaultImg": "../assets/images/hero.jpg",
  "cookingVerb": "I wok & gryta",
  "weekData": [
    {
      "day": "Mån",
      "rev": 10800,
      "ord": 58
    },
    {
      "day": "Tis",
      "rev": 12900,
      "ord": 71
    },
    {
      "day": "Ons",
      "rev": 13400,
      "ord": 74
    },
    {
      "day": "Tor",
      "rev": 14100,
      "ord": 79
    },
    {
      "day": "Fre",
      "rev": 15800,
      "ord": 88
    },
    {
      "day": "Lör",
      "rev": 9200,
      "ord": 49
    },
    {
      "day": "Sön",
      "rev": 7800,
      "ord": 41
    }
  ],
  "baseBestSellers": [
    {
      "name": "Vietnamesisk Phở med oxkött",
      "cat": "Vietnamesisk klassiker",
      "img": "assets/images/dish-pho-beef.jpg",
      "sold": 124,
      "rev": 21700
    },
    {
      "name": "Poke Bowl Lax",
      "cat": "Poke Bowls",
      "img": "assets/images/dish-poke.jpg",
      "sold": 98,
      "rev": 16562
    },
    {
      "name": "Nudelskål med BBQ-grillat fläsk",
      "cat": "Nudelskål",
      "img": "assets/images/dish-bbq-beef.jpg",
      "sold": 83,
      "rev": 14525
    },
    {
      "name": "Bánh Mì",
      "cat": "Gatumat",
      "img": "assets/images/dish-banhmi.jpg",
      "sold": 106,
      "rev": 8374
    },
    {
      "name": "Pad Thai med räkor",
      "cat": "Wokat",
      "img": "assets/images/dish-padthai.jpg",
      "sold": 72,
      "rev": 11448
    }
  ],
  "heatmap": [
    {
      "hour": "11:00–13:00",
      "label": "Lindholmen lunchrush",
      "orders": 68,
      "pct": 100
    },
    {
      "hour": "13:00–16:00",
      "label": "Eftermiddag",
      "orders": 21,
      "pct": 31
    },
    {
      "hour": "16:30–19:00",
      "label": "Middag & take away",
      "orders": 44,
      "pct": 65
    },
    {
      "hour": "19:00–20:00",
      "label": "Sen hämtning",
      "orders": 18,
      "pct": 26
    }
  ],
  "defaultSettings": {
    "name": "Ha Long Bay",
    "address": "Lindholmspiren 9",
    "zipCity": "417 56 Göteborg",
    "phone": "072-006 47 38",
    "swish": "123 456 78 90",
    "instagram": "",
    "waitTime": "10–15 min",
    "orderType": "Avhämtning · Lindholmspiren",
    "acceptOrders": true,
    "staffPin": "1234",
    "introMsg": "Tack för din beställning hos Ha Long Bay! Vi bekräftar din beställning inom kort.",
    "outroMsg": "Välkommen till Lindholmspiren 9, Göteborg. Swish: 123 456 78 90"
  },
  "defaultOrders": [
    {
      "id": "#1024",
      "customer": "Erik Holmberg",
      "phone": "070-332 91 04",
      "tid": "11:48",
      "pickupTime": "12:05",
      "kanal": "Swish",
      "paymentStatus": "verified",
      "total": 334,
      "status": "cooking",
      "elapsedSec": 190,
      "note": "Packa buljong separat",
      "items": [
        {
          "qty": 1,
          "name": "Vietnamesisk Phở med oxkött (Phở bò)",
          "price": 175,
          "mods": [
            "Mild 12-timmars buljong"
          ]
        },
        {
          "qty": 1,
          "name": "Pad Thai med kyckling (Pad Thai gà)",
          "price": 159,
          "mods": []
        }
      ]
    },
    {
      "id": "#1023",
      "customer": "Linnéa Ek",
      "phone": "073-774 10 22",
      "tid": "11:52",
      "pickupTime": "Snarast",
      "kanal": "Swish",
      "paymentStatus": "unverified",
      "total": 248,
      "status": "new",
      "elapsedSec": 50,
      "note": "",
      "items": [
        {
          "qty": 1,
          "name": "Poke Bowl Lax",
          "price": 169,
          "mods": []
        },
        {
          "qty": 1,
          "name": "Bánh Mì (Bánh mì Việt Nam)",
          "price": 79,
          "mods": []
        }
      ]
    }
  ],
  "defaultHours": [
    {
      "day": "Måndag–Fredag",
      "time": "10:30–20:00",
      "note": "Lunch & kvällsservering"
    },
    {
      "day": "Lördag–Söndag",
      "time": "12:00–20:00",
      "note": "Helgöppet"
    }
  ],
  "defaultCatering": [
    {
      "title": "Lindholmen Tech Hub — Möteslunch",
      "meta": "16 dec · 40 personer · Lindholmspiren",
      "phone": "070-221 90 45",
      "status": "new"
    }
  ]
};

const MENU = [
  {
    "id": "forratter-banhmi",
    "label": "Förrätter & Bánh Mì",
    "desc": "Färska rispappersrullar, krispiga vårrullar & vietnamesisk baguette.",
    "optGroup": "hlb_bowl",
    "items": [
      {
        "id": "summer-rolls",
        "name": "Färska vårrullar (Gỏi cuốn)",
        "price": 85,
        "desc": "Färska rispappersrullar med risvermicelli, sallad, örter, gurka och fyllning. Serveras med dippsås.",
        "img": "assets/images/dish-rolls.jpg"
      },
      {
        "id": "spring-rolls",
        "name": "Vårrullar med kyckling & räkor (Chả giò gà, tôm)",
        "price": 85,
        "desc": "Hemlagade krispiga vårrullar fyllda med kyckling, räkor, grönsaker, glasnudlar och kryddor.",
        "img": "assets/images/dish-spring.jpg"
      },
      {
        "id": "banh-mi",
        "name": "Bánh Mì (Bánh mì Việt Nam)",
        "price": 79,
        "desc": "Krispig vietnamesisk baguette med kött, picklade grönsaker, gurka, koriander, chili, majonnäs/paté och husets sås.",
        "img": "assets/images/dish-banhmi.jpg"
      }
    ]
  },
  {
    "id": "pho-nudelskal",
    "label": "Vietnamesisk Phở & Nudelskål",
    "desc": "12-timmars buljong med risnudlar, BBQ-grillat kött & färska örter.",
    "optGroup": "hlb_pho",
    "items": [
      {
        "id": "pho-bo",
        "name": "Vietnamesisk Phở med oxkött (Phở bò)",
        "price": 175,
        "desc": "Nudelsoppa på ris med oxkött, 12-timmars oxbuljong, örter, grönsaker och risnudlar.",
        "img": "assets/images/dish-pho-beef.jpg"
      },
      {
        "id": "pho-ga",
        "name": "Vietnamesisk Phở med kyckling (Phở gà)",
        "price": 175,
        "desc": "Nudelsoppa på ris med kyckling, 12-timmars kycklingbuljong, örter, grönsaker och risnudlar.",
        "img": "assets/images/dish-pho-beef.jpg"
      },
      {
        "id": "spring-rolls-noodle",
        "name": "Vårrullar med kyckling & räkor med nudlar (Bún chả giò gà, tôm)",
        "price": 149,
        "desc": "Risnudlar toppade med hemlagade krispiga vårrullar (kyckling & räkor), färska örter, grönsakssallad och dressing.",
        "img": "assets/images/dish-spring.jpg"
      },
      {
        "id": "bbq-pork-bowl",
        "name": "Nudelskål med BBQ-grillat fläsk (Bún thịt nướng)",
        "price": 175,
        "desc": "Risnudlar med BBQ-grillat fläsk, vårrullar, grönsakssallad, örter och dressing.",
        "img": "assets/images/dish-bbq-beef.jpg"
      },
      {
        "id": "bbq-chicken-bowl",
        "name": "Nudelskål med BBQ-grillad kyckling (Bún gà nướng)",
        "price": 175,
        "desc": "Risnudlar med BBQ-grillad kyckling, vårrullar, grönsakssallad, örter och dressing.",
        "img": "assets/images/dish-bbq-beef.jpg"
      },
      {
        "id": "bbq-beef-bowl",
        "name": "Nudelskål med BBQ-grillad oxe (Bún bò nướng)",
        "price": 185,
        "desc": "Risnudlar med BBQ-grillad oxe, vårrullar, grönsakssallad, örter och dressing.",
        "img": "assets/images/dish-bbq-beef.jpg"
      }
    ]
  },
  {
    "id": "wok-favoriter",
    "label": "Wok & Husets Favoriter",
    "desc": "Pad Thai, koreansk Bibimbap, krispig fisk och wokat från grill & panna.",
    "optGroup": "hlb_bowl",
    "items": [
      {
        "id": "pad-thai-shrimp",
        "name": "Pad Thai med räkor (Pad Thai tôm)",
        "price": 159,
        "desc": "Wokade risnudlar med räkor, ägg, böngroddar, salladslök, jordnötter och Pad Thai-sås.",
        "img": "assets/images/dish-padthai.jpg"
      },
      {
        "id": "pad-thai-chicken",
        "name": "Pad Thai med kyckling (Pad Thai gà)",
        "price": 159,
        "desc": "Wokade risnudlar med kyckling, ägg, böngroddar, salladslök, jordnötter och Pad Thai-sås.",
        "img": "assets/images/dish-padthai.jpg"
      },
      {
        "id": "crispy-fried-fish",
        "name": "Krispigt friterad fisk med teriyakisås",
        "price": 249,
        "desc": "Panerad krispig fiskfilé glaserad med teriyakisås, serveras med ris och wokade säsongsgrönsaker.",
        "img": "assets/images/dish-fish.jpg"
      },
      {
        "id": "sweet-spicy-prawns",
        "name": "Söta och kryddiga räkor med säsongsgrönsaker",
        "price": 259,
        "desc": "Wokade räkor i söt-kryddig sås med säsongsgrönsaker, serveras med ris.",
        "img": "assets/images/dish-fish.jpg"
      },
      {
        "id": "bibimbap",
        "name": "Koreansk Bibimbap med oxkött",
        "price": 175,
        "desc": "Koreansk blandad risskål med oxkött, grönsaker, ris och sås.",
        "img": "assets/images/dish-bibimbap.jpg"
      }
    ]
  },
  {
    "id": "poke-veg",
    "label": "Poke Bowls & Vegetariskt",
    "desc": "Fräscha Poke Bowls med lax, räkor, kyckling, yakiniku eller 100 % vegansk tofu.",
    "optGroup": "hlb_bowl",
    "items": [
      {
        "id": "poke-bowl-salmon",
        "name": "Poke Bowl Lax",
        "price": 169,
        "desc": "Lax, krispig sallad, koriander, böngroddar, gurka, rödlök, sojabönor, sesamfrön, rödkål, senapsvinägrett och vegansk vitlökskräm.",
        "img": "assets/images/dish-poke.jpg"
      },
      {
        "id": "poke-bowl-chicken",
        "name": "Poke Bowl Kyckling",
        "price": 159,
        "desc": "Kycklingfilé, krispig sallad, koriander, böngroddar, gurka, rödlök, sojabönor, sesamfrön, rödkål, senapsvinägrett och vegansk vitlökskräm.",
        "img": "assets/images/dish-poke.jpg"
      },
      {
        "id": "poke-bowl-yakiniku",
        "name": "Poke Bowl Yakiniku-biff",
        "price": 169,
        "desc": "Japansk yakiniku-biff, krispig sallad, koriander, böngroddar, gurka, rödlök, sojabönor, sesamfrön, rödkål, senapsvinägrett och vegansk vitlökskräm.",
        "img": "assets/images/dish-poke.jpg"
      },
      {
        "id": "poke-bowl-tempura-shrimp",
        "name": "Poke Bowl Tempuraräkor",
        "price": 159,
        "desc": "Tempuraräkor, krispig sallad, koriander, böngroddar, gurka, rödlök, sojabönor, sesamfrön, rödkål, senapsvinägrett och vegansk vitlökskräm.",
        "img": "assets/images/dish-poke.jpg"
      },
      {
        "id": "poke-bowl-shrimp",
        "name": "Poke Bowl Räkor",
        "price": 159,
        "desc": "Räkor, krispig sallad, koriander, böngroddar, gurka, rödlök, sojabönor, sesamfrön, rödkål, senapsvinägrett och vegansk vitlökskräm.",
        "img": "assets/images/dish-poke.jpg"
      },
      {
        "id": "poke-bowl-tofu",
        "name": "Poke Bowl Tofu",
        "price": 149,
        "desc": "Tofu, krispig sallad, koriander, böngroddar, gurka, rödlök, sojabönor, sesamfrön, rödkål, senapsvinägrett och vegansk vitlökskräm.",
        "img": "assets/images/dish-poke.jpg"
      },
      {
        "id": "veg-noodle",
        "name": "Vegetarisk nudelskål (Bún chay)",
        "price": 149,
        "desc": "Vegansk nudelsallad med risnudlar, tofu, grönsaker, friterade vårrullar och sojasås.",
        "img": "assets/images/dish-veg.jpg"
      },
      {
        "id": "veg-rice",
        "name": "Vegetarisk risskål (Cơm chay)",
        "price": 149,
        "desc": "Vegansk risrätt med tofu, grönsaker, cashewnötter och sås.",
        "img": "assets/images/dish-veg.jpg"
      }
    ]
  },
  {
    "id": "dryck",
    "label": "Dryck",
    "desc": "Kall dryck & vietnamesiskt iskaffe till din avhämtning.",
    "optGroup": "drink",
    "items": [
      {
        "id": "hlb-lask",
        "name": "Läsk 33 cl / Loka",
        "price": 25,
        "desc": "Kall burkdryck till maten.",
        "img": "assets/images/drinks-assorted.jpg"
      },
      {
        "id": "hlb-viet-coffee",
        "name": "Iskaffe på vietnamesiskt vis",
        "price": 49,
        "desc": "Bryggt mörkt kaffe med söt kondenserad mjölk över is.",
        "img": "assets/images/drinks-assorted.jpg"
      }
    ]
  }
];

const MODIFIER_GROUPS = {
  "hlb_bowl": [
    {
      "label": "Styrka",
      "type": "radio",
      "choices": [
        {
          "label": "Mild",
          "price": 0,
          "includedLabel": "Standard"
        },
        {
          "label": "Mellanstark",
          "price": 0
        },
        {
          "label": "Extra chili vid sidan",
          "price": 0
        }
      ]
    },
    {
      "label": "Extra tillval",
      "type": "checkbox",
      "choices": [
        {
          "label": "Extra jordnötter",
          "price": 10
        },
        {
          "label": "Extra koriander & lime",
          "price": 0
        },
        {
          "label": "Extra vårrulle (1 st)",
          "price": 25
        },
        {
          "label": "Extra kött / räkor",
          "price": 35
        }
      ]
    }
  ],
  "hlb_pho": [
    {
      "label": "Serveras med böngroddar, örter & hoisinsås",
      "type": "radio",
      "choices": [
        {
          "label": "Mild 12-timmars buljong",
          "price": 0,
          "includedLabel": "Ingår"
        },
        {
          "label": "Extra sriracha & färsk chili",
          "price": 0
        }
      ]
    },
    {
      "label": "Tillbehör",
      "type": "checkbox",
      "choices": [
        {
          "label": "Extra oxkött / kyckling",
          "price": 35
        },
        {
          "label": "2 st krispiga vårrullar till",
          "price": 45
        }
      ]
    }
  ],
  "drink": [
    {
      "label": "Servering",
      "type": "radio",
      "choices": [
        {
          "label": "Kylskåpskall",
          "price": 0,
          "includedLabel": "Standard"
        }
      ]
    }
  ]
};
