import { IngredientCost } from "./types";

export interface WorldFood {
  id: string;
  name: string;
  nativeName?: string;
  origin: string;
  region: "Persian" | "Middle East" | "Asia" | "Europe" | "Americas" | "Africa";
  emoji: string;
  description: string;
  culturalBackground: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sodium: number;
  healthScore: number;
  healthRatingLabel: string;
  servingSize: string;
  funFact: string;
  summary: string;
  priceToman: number;
  priceUSD: number;
  ingredientCosts: IngredientCost[];
  nutritionalHighlights: string[];
  nutritionalWarnings: string[];
  ingredientsList: string[];

  // Persian localized fields
  nameFa?: string;
  originFa?: string;
  regionFa?: string;
  descriptionFa?: string;
  culturalBackgroundFa?: string;
  servingSizeFa?: string;
  funFactFa?: string;
  summaryFa?: string;
  ingredientCostsFa?: IngredientCost[];
  nutritionalHighlightsFa?: string[];
  nutritionalWarningsFa?: string[];
  ingredientsListFa?: string[];
}

export const WORLD_FOODS: WorldFood[] = [
  {
    id: "ghormeh_sabzi",
    name: "Ghormeh Sabzi (Herb Stew)",
    nativeName: "قورمه سبزی با برنج زعفرانی",
    nameFa: "قورمه سبزی با برنج زعفرانی",
    origin: "Iran",
    originFa: "ایران",
    region: "Persian",
    regionFa: "ایرانی",
    emoji: "🍲",
    description: "The quintessential Persian slow-cooked herb stew featuring tender lamb or beef, kidney beans, dried Persian limes (limoo amani), and aromatic sautéed herbs.",
    descriptionFa: "اصیل‌ترین خورش سنتی ایرانی با گوشت گوسفندی یا گوساله، لوبیا قرمز، لیمو عمانی و سبزیجات معطر سرخ‌شده.",
    culturalBackground: "Considered the national dish of Iran with roots dating back thousands of years. It represents Persian culinary philosophy: balancing hot and cold energies through cooling dried limes and warming green herbs.",
    culturalBackgroundFa: "خورش ملی و نماد سفره ایرانی با قدمتی چند هزار ساله؛ بازتاب‌دهنده تعادل سنتی طبع‌های گرم و سرد با لیمو عمانی خنک و سبزیجات معطر گرم.",
    calories: 420,
    protein: 28,
    carbs: 38,
    fat: 16,
    sodium: 480,
    healthScore: 92,
    healthRatingLabel: "A - Excellent",
    servingSize: "1 plate (350g with saffron rice)",
    servingSizeFa: "۱ بشقاب (۳۵۰ گرم با برنج زعفرانی)",
    funFact: "The unique sour aroma comes from sun-dried Persian black limes (Limoo Amani) punctured before simmering.",
    funFactFa: "عطر ترش و منحصر‌به‌فرد این خورش ناشی از لیمو عمانی آفتاب‌خشک است که پیش از پخت سوراخ می‌شود تا عصاره آن خارج گردد.",
    summary: "Rich in antioxidants and iron from slow-simmered herbs (parsley, leek, coriander, fenugreek) and complex fiber from kidney beans.",
    summaryFa: "سرشار از آنتی‌اکسیدان‌ها، فیبر گیاهی و آهن طبیعی حاصل از سبزیجات تازه (تره، جعفری، گشنیز، شنبلیله) و لوبیا قرمز.",
    priceToman: 950000,
    priceUSD: 4.13,
    ingredientCosts: [
      { name: "Lamb / Beef Chuck (120g)", amount: "120g", costToman: 600000, costUSD: 2.61 },
      { name: "Persian Stew Herbs (Sabzi Ghormeh 100g)", amount: "100g", costToman: 130000, costUSD: 0.57 },
      { name: "Red Kidney Beans (40g)", amount: "40g", costToman: 60000, costUSD: 0.26 },
      { name: "Basmati Rice & Saffron (80g)", amount: "80g", costToman: 110000, costUSD: 0.48 },
      { name: "Dried Lime (Limoo) & Oil/Spices", amount: "portion", costToman: 50000, costUSD: 0.22 }
    ],
    ingredientCostsFa: [
      { name: "گوشت گوسفندی / گوساله (۱۲۰ گرم)", amount: "۱۲۰ گرم", costToman: 600000, costUSD: 2.61 },
      { name: "سبزی قورمه سرخ‌شده (۱۰۰ گرم)", amount: "۱۰۰ گرم", costToman: 130000, costUSD: 0.57 },
      { name: "لوبیا قرمز مرغوب (۴۰ گرم)", amount: "۴۰ گرم", costToman: 60000, costUSD: 0.26 },
      { name: "برنج دم‌سیاه با زعفران (۸۰ گرم)", amount: "۸۰ گرم", costToman: 110000, costUSD: 0.48 },
      { name: "لیمو عمانی، روغن و ادویه خورش", amount: "سهم مصرفی", costToman: 50000, costUSD: 0.22 }
    ],
    nutritionalHighlights: [
      "Extremely high in dietary fiber from fresh greens & beans",
      "High quality bioavailable protein (28g)",
      "High natural iron, magnesium, and vitamin K"
    ],
    nutritionalHighlightsFa: [
      "بسیار سرشار از فیبر رژیمی برگرفته از سبزیجات تازه و حبوبات",
      "پروتئین باکیفیت و با قابلیت جذب بالا (۲۸ گرم)",
      "منبع غنی آهن، منیزیم و ویتامین K"
    ],
    nutritionalWarnings: [
      "Avoid excess frying oil when preparing the herb mixture"
    ],
    nutritionalWarningsFa: [
      "از روغن زیاد هنگام سرخ کردن سبزی پرهیز کنید"
    ],
    ingredientsList: ["Lamb/Beef", "Parsley", "Coriander", "Fenugreek", "Persian Chives (Tareh)", "Red Kidney Beans", "Dried Persian Lime", "Turmeric", "Basmati Rice"],
    ingredientsListFa: ["گوشت گوساله/گوسفند", "جعفری", "گشنیز", "شنبلیله", "تره", "لوبیا قرمز", "لیمو عمانی", "زردچوبه", "برنج زعفرانی"]
  },
  {
    id: "chelo_kabab",
    name: "Chelo Kabab Koobideh",
    nativeName: "چلو کباب کوبیده سنتی با گوجه",
    nameFa: "چلو کباب کوبیده سنتی با گوجه",
    origin: "Iran",
    originFa: "ایران",
    region: "Persian",
    regionFa: "ایرانی",
    emoji: "🍢",
    description: "Iconic Persian skewered minced lamb and beef grilled over charcoal, served over steamed saffron basmati rice with grilled tomatoes and butter.",
    descriptionFa: "کباب کوبیده سنتی زغالی با گوشت تازه گوسفندی و گوساله، همراه با چلو زعفرانی، گوجه کبابی و کره محلی.",
    culturalBackground: "A royal tradition popularized during the Qajar era in Tabriz and Tehran, Chelo Kabab is now the ultimate celebratory Persian meal.",
    culturalBackgroundFa: "غذای درباری دوره قاجار در تبریز و تهران که امروز محبوب‌ترین غذای میهمانی‌ها و نماد فرهنگ غذایی ایران است.",
    calories: 680,
    protein: 38,
    carbs: 62,
    fat: 28,
    sodium: 580,
    healthScore: 78,
    healthRatingLabel: "B - Good",
    servingSize: "2 skewers with rice (400g)",
    servingSizeFa: "۲ سیخ با چلو زعفرانی (۴۰۰ گرم)",
    funFact: "Traditional diners sprinkle powdered red sumac on the meat, which helps aid digestion and cut through rich fats.",
    funFactFa: "پاشیدن سماق روی کباب نه تنها طعم لذیذی به آن می‌دهد بلکه به هضم چربی‌ها و کاهش جذب چربی‌های اشباع کمک می‌کند.",
    summary: "Outstanding source of lean animal protein, B-vitamins, and zinc, though higher in saturated fats and carbohydrates from buttery rice.",
    summaryFa: "منبع فوق‌العاده پروتئین حیوانی باکیفیت، ویتامین‌های گروه B و روی؛ همراه با چربی متوسط و کربوهیدرات برنج.",
    priceToman: 1150000,
    priceUSD: 5.0,
    ingredientCosts: [
      { name: "Minced Lamb & Beef (200g)", amount: "200g", costToman: 820000, costUSD: 3.57 },
      { name: "Basmati Rice with Saffron (120g)", amount: "120g", costToman: 200000, costUSD: 0.87 },
      { name: "Grated Onions & Seasonings", amount: "50g", costToman: 40000, costUSD: 0.17 },
      { name: "Grilled Tomatoes & Sumac", amount: "2 pcs", costToman: 60000, costUSD: 0.26 },
      { name: "Butter & Lemon", amount: "portion", costToman: 30000, costUSD: 0.13 }
    ],
    ingredientCostsFa: [
      { name: "گوشت چرخ‌کرده قلوه‌گاه و راسته (۲۰۰ گرم)", amount: "۲۰۰ گرم", costToman: 820000, costUSD: 3.57 },
      { name: "برنج طارم درجه یک با زعفران (۱۲۰ گرم)", amount: "۱۲۰ گرم", costToman: 200000, costUSD: 0.87 },
      { name: "پیاز رنده‌شده و ادویه مخصوص", amount: "۵۰ گرم", costToman: 40000, costUSD: 0.17 },
      { name: "گوجه کبابی و سماق اعلا تبریز", amount: "۲ عدد", costToman: 60000, costUSD: 0.26 },
      { name: "کره حیوانی و لیمو ترش", amount: "سهم مصرفی", costToman: 30000, costUSD: 0.13 }
    ],
    nutritionalHighlights: [
      "Superior protein payload (38g) ideal for muscle building",
      "Rich in natural zinc and heme-iron",
      "Sumac spice provides concentrated polyphenol antioxidants"
    ],
    nutritionalHighlightsFa: [
      "۳۸ گرم پروتئین قدرتمند مناسب عضله‌سازی و بازسازی بافت‌ها",
      "سرشار از روی و آهن هِم با جذب بالا",
      "آنتی‌اکسیدان‌های طبیعی سماق ضدالتهاب"
    ],
    nutritionalWarnings: [
      "Moderate calorie density; consider half-portion rice if cutting carbs"
    ],
    nutritionalWarningsFa: [
      "تراکم کالری بالا؛ در صورت رژیم لاغری نیمی از برنج را مصرف کنید"
    ],
    ingredientsList: ["Minced Lamb/Beef", "Basmati Rice", "Saffron", "Onion", "Sumac", "Tomato", "Butter", "Black Pepper", "Salt"],
    ingredientsListFa: ["گوشت چرخ‌کرده گوسفند و گوساله", "برنج ایرانی", "زعفران", "پیاز", "سماق", "گوجه‌فرنگی", "کره", "فلفل سیاه", "نمک"]
  },
  {
    id: "ash_reshteh",
    name: "Ash Reshteh (Persian Noodle Soup)",
    nativeName: "آش رشته سنتی با کشک و نعناداغ",
    nameFa: "آش رشته سنتی با کشک و نعناداغ",
    origin: "Iran",
    originFa: "ایران",
    region: "Persian",
    regionFa: "ایرانی",
    emoji: "🥣",
    description: "A hearty, nourishing thick soup made with legumes (chickpeas, lentils, beans), fresh herbs, flat noodles (reshteh), topped with kashk (whey) and fried mint.",
    descriptionFa: "آش مقوی و اصیل با حبوبات (نخود، لوبیا چیتی، عدس)، سبزی آش تازه، رشته سنتی، کشک غلیظ و نعناداغ معطر.",
    culturalBackground: "Symbol of good fortune, traditionally cooked during Nowruz and seasonal gatherings. The noodles symbolize navigating the threads of life toward success.",
    culturalBackgroundFa: "نماد پیوند، برکت و شادکامی در نوروز و دورهمی‌های خانوادگی؛ رشته‌ها نماد گشوده شدن گره‌های زندگی هستند.",
    calories: 340,
    protein: 16,
    carbs: 52,
    fat: 8,
    sodium: 520,
    healthScore: 89,
    healthRatingLabel: "A - Excellent",
    servingSize: "1 generous bowl (320g)",
    servingSizeFa: "۱ کاسه بزرگ (۳۲۰ گرم)",
    funFact: "Kashk, a sun-dried salted sour whey, is one of the world's most concentrated sources of natural fermented calcium and protein.",
    funFactFa: "کشک سنتی یکی از متراکم‌ترین منابع کلسیم و پروتئین تخمیری طبیعی جهان است.",
    summary: "Vegetarian powerhouse packed with plant proteins, legumes, gut-healthy greens, and slow-burning complex carbs.",
    summaryFa: "یک غذای گیاهی کامل و مقوی سرشار از پروتئین گیاهی، فیبر مفید برای گوارش و کربوهیدرات‌های پیچیده.",
    priceToman: 420000,
    priceUSD: 1.83,
    ingredientCosts: [
      { name: "Mixed Legumes (Chickpeas, Lentils, Beans 80g)", amount: "80g", costToman: 150000, costUSD: 0.65 },
      { name: "Fresh Herb Mix (Spinach, Coriander, Dill 100g)", amount: "100g", costToman: 90000, costUSD: 0.39 },
      { name: "Persian Reshteh Noodles (50g)", amount: "50g", costToman: 60000, costUSD: 0.26 },
      { name: "Kashk Whey & Fried Mint Garnish", amount: "40g", costToman: 80000, costUSD: 0.35 },
      { name: "Caramelized Fried Onions (Piaz Dagh)", amount: "30g", costToman: 40000, costUSD: 0.18 }
    ],
    ingredientCostsFa: [
      { name: "حبوبات مخلوط (نخود، لوبیا، عدس ۸۰ گرم)", amount: "۸۰ گرم", costToman: 150000, costUSD: 0.65 },
      { name: "سبزی آش تازه (اسفناج، تره، گشنیز، جعفری)", amount: "۱۰۰ گرم", costToman: 90000, costUSD: 0.39 },
      { name: "رشته آشی سنتی (۵۰ گرم)", amount: "۵۰ گرم", costToman: 60000, costUSD: 0.26 },
      { name: "کشک محلی غلیظ و نعناداغ", amount: "۴۰ گرم", costToman: 80000, costUSD: 0.35 },
      { name: "پیازداغ و سیرداغ کاراملی", amount: "۳۰ گرم", costToman: 40000, costUSD: 0.18 }
    ],
    nutritionalHighlights: [
      "Outstanding plant-based diversity (over 7 plants in one bowl)",
      "High in calcium from cultured Persian Kashk",
      "High dietary fiber (9g) for sustained satiety"
    ],
    nutritionalHighlightsFa: [
      "تنوع غذایی گیاهی فوق‌العاده (بیش از ۷ گیاه و سبزی در یک کاسه)",
      "منبع عالی کلسیم طبیعی از کشک سنتی",
      "۹ گرم فیبر رژیمی که احساس سیری طولانی‌مدت ایجاد می‌کند"
    ],
    nutritionalWarnings: [
      "Moderate sodium due to salted Kashk seasoning"
    ],
    nutritionalWarningsFa: [
      "به دلیل نمک کشک، مصرف نمک اضافی را به حداقل برسانید"
    ],
    ingredientsList: ["Reshteh Noodles", "Chickpeas", "Lentils", "Navy Beans", "Spinach", "Coriander", "Dill", "Kashk (Whey)", "Mint", "Onion"],
    ingredientsListFa: ["رشته آشی", "نخود", "عدس", "لوبیا چیتی", "اسفناج", "گشنیز", "شوید", "کشک", "نعنا", "پیاز"]
  },
  {
    id: "mirza_ghasemi",
    name: "Mirza Ghasemi (Smoked Eggplant)",
    nativeName: "میرزا قاسمی اصیل گیلانی",
    nameFa: "میرزا قاسمی اصیل گیلانی",
    origin: "Iran (Gilan)",
    originFa: "ایران (گیلان)",
    region: "Persian",
    regionFa: "ایرانی",
    emoji: "🍆",
    description: "Famous northern Iranian dish made of charred wood-smoked eggplants blended with ripe tomatoes, copious garlic, and whipped farm eggs.",
    descriptionFa: "خوراک مشهور گیلان با بادمجان‌های کباب‌شده روی زغال، گوجه‌فرنگی رنده‌شده، سیر فراوان و تخم‌مرغ تازه محلی.",
    culturalBackground: "Originating in Gilan (UNESCO Creative City of Gastronomy), invented by Mohammad Ghasem Khan, governor of Rasht in the 19th century.",
    culturalBackgroundFa: "برآمده از رشت، شهر خلاق خوراک‌شناسی یونسکو؛ ابداع‌شده توسط محمدقاسم خان والی رشت در دوره قاجار.",
    calories: 210,
    protein: 11,
    carbs: 16,
    fat: 12,
    sodium: 320,
    healthScore: 94,
    healthRatingLabel: "A - Excellent",
    servingSize: "1 bowl with Sangak bread (220g)",
    servingSizeFa: "۱ کاسه با نان سنگک (۲۲۰ گرم)",
    funFact: "The irresistible smoky taste comes from grilling whole eggplants directly over open hardwood embers until charred black.",
    funFactFa: "عطر دودی فوق‌العاده این غذا ناشی از سوزاندن مستقیم پوست بادمجان روی زغال چوب است.",
    summary: "Extremely nutrient-dense and low in calories, providing powerful antioxidants (nasunin in eggplants, allicin in garlic) and egg protein.",
    summaryFa: "بسیار متراکم از نظر مواد مغذی و کم‌کالری؛ سرشار از آنتی‌اکسیدان ناسونین بادمجان، آلیسین ضدعفونی‌کننده سیر و پروتئین تخم‌مرغ.",
    priceToman: 400000,
    priceUSD: 1.74,
    ingredientCosts: [
      { name: "Charred Eggplants (200g)", amount: "200g", costToman: 150000, costUSD: 0.65 },
      { name: "Farm Eggs (2 pcs)", amount: "2 pcs", costToman: 110000, costUSD: 0.48 },
      { name: "Plum Tomatoes (150g)", amount: "150g", costToman: 65000, costUSD: 0.28 },
      { name: "Fresh Garlic & Turmeric", amount: "4 cloves", costToman: 35000, costUSD: 0.15 },
      { name: "Olive Oil & Seasonings", amount: "portion", costToman: 40000, costUSD: 0.18 }
    ],
    ingredientCostsFa: [
      { name: "بادمجان کبابی زغالی (۲۰۰ گرم)", amount: "۲۰۰ گرم", costToman: 150000, costUSD: 0.65 },
      { name: "تخم‌مرغ محلی تازه (۲ عدد)", amount: "۲ عدد", costToman: 110000, costUSD: 0.48 },
      { name: "گوجه‌فرنگی رنده‌شده پخته (۱۵۰ گرم)", amount: "۱۵۰ گرم", costToman: 65000, costUSD: 0.28 },
      { name: "سیر تازه شمال و زردچوبه", amount: "۴ حبه", costToman: 35000, costUSD: 0.15 },
      { name: "روغن زیتون گیلان و چاشنی‌ها", amount: "سهم مصرفی", costToman: 40000, costUSD: 0.18 }
    ],
    nutritionalHighlights: [
      "Low calorie density with high volume and satiety",
      "Loaded with garlic allicin for cardiovascular support",
      "High lutein and zeaxanthin from egg yolks"
    ],
    nutritionalHighlightsFa: [
      "تراکم کالری پایین با حجم سیرکننده بالا",
      "سرشار از آلیسین سیر برای سلامت قلب و عروق",
      "لوتئین و زآگزانتین تخم‌مرغ برای تقویت بینایی"
    ],
    nutritionalWarnings: [
      "Ensure moderate oil usage when scrambling the eggs"
    ],
    nutritionalWarningsFa: [
      "هنگام طبخ از روغن زیتون ملایم و به میزان کنترل‌شده استفاده نمایید"
    ],
    ingredientsList: ["Charred Eggplants", "Eggs", "Tomatoes", "Garlic", "Turmeric", "Olive Oil", "Black Pepper", "Sea Salt"],
    ingredientsListFa: ["بادمجان کبابی", "تخم‌مرغ", "گوجه‌فرنگی", "سیر تازه", "زردچوبه", "روغن زیتون", "فلفل سیاه", "نمک"]
  },
  {
    id: "kimchi",
    name: "Korean Kimchi & Tofu Plate",
    nativeName: "کیمچی و توفو سنتی کره",
    nameFa: "کیمچی و توفو سنتی کره",
    origin: "South Korea",
    originFa: "کره جنوبی",
    region: "Asia",
    regionFa: "آسیا",
    emoji: "🥬",
    description: "A traditional fermented Korean side dish made of salted napa cabbage, radishes, and gochugaru chili, served with warm steamed tofu.",
    descriptionFa: "خوراک تخمیری و سنتی کره‌ای تهیه شده از کلم ناپا، تربچه، فلفل گوچوگارو و سیر، همراه با توفو بخارپز پروتئینی.",
    culturalBackground: "UNESCO Intangible Cultural Heritage. The preparation ritual (Kimjang) brings communities together each autumn to prepare for winter.",
    culturalBackgroundFa: "میراث فرهنگی ناملموس یونسکو؛ سنت «کیم‌جانگ» پیونددهنده خانواده‌ها در فصل پاییز برای تهیه ذخیره زمستانی است.",
    calories: 145,
    protein: 12,
    carbs: 9,
    fat: 6,
    sodium: 490,
    healthScore: 96,
    healthRatingLabel: "A - Excellent",
    servingSize: "1 plate (200g)",
    servingSizeFa: "۱ بشقاب (۲۰۰ گرم)",
    funFact: "Fermentation produces millions of beneficial lactic acid bacteria per gram, rivaling yogurt in probiotic density.",
    funFactFa: "فرایند تخمیر کیمچی میلیون‌ها باکتری پروبیوتیک زنده تولید می‌کند که تراکم آن با بهترین ماست‌های دنیا برابری می‌کند.",
    summary: "Outstanding gut-healing superfood pairing live active cultures with clean plant protein and anti-inflammatory capsaicin.",
    summaryFa: "سوپرفود تقویت‌کننده میکروبیوم روده با پروبیوتیک‌های فعال، پروتئین گیاهی پاک توفو و کپسایسین ضدالتهاب.",
    priceToman: 430000,
    priceUSD: 1.87,
    ingredientCosts: [
      { name: "Fermented Kimchi (120g)", amount: "120g", costToman: 220000, costUSD: 0.96 },
      { name: "Organic Silken Tofu (100g)", amount: "100g", costToman: 150000, costUSD: 0.65 },
      { name: "Toasted Sesame & Scallions", amount: "garnish", costToman: 60000, costUSD: 0.26 }
    ],
    ingredientCostsFa: [
      { name: "کیمچی کلم تخمیری دست‌ساز (۱۲۰ گرم)", amount: "۱۲۰ گرم", costToman: 220000, costUSD: 0.96 },
      { name: "توفو تازه گیاهی ارگانیک (۱۰۰ گرم)", amount: "۱۰۰ گرم", costToman: 150000, costUSD: 0.65 },
      { name: "کنجد برشته و پیازچه تازه", amount: "چاشنی", costToman: 60000, costUSD: 0.26 }
    ],
    nutritionalHighlights: [
      "Millions of gut-friendly active probiotics",
      "Very low calorie density (only 145 kcal)",
      "Rich in Vitamins A, C, and K"
    ],
    nutritionalHighlightsFa: [
      "میلیون‌ها باکتری پروبیوتیک فعال برای سلامت روده",
      "کالری فوق‌العاده کم (تنها ۱۴۵ کالری)",
      "منبع غنی ویتامین‌های A، C و K"
    ],
    nutritionalWarnings: [
      "Moderate sodium due to sea salt brining process"
    ],
    nutritionalWarningsFa: [
      "به دلیل فرآیند تخمیر با نمک دریایی، سدیم متوسط دارد"
    ],
    ingredientsList: ["Napa Cabbage", "Radish", "Tofu", "Gochugaru Chili", "Garlic", "Ginger", "Green Onion", "Sesame Seeds"],
    ingredientsListFa: ["کلم ناپا", "تربچه", "توفو", "فلفل قرمز گوچوگارو", "سیر", "زنجبیل", "پیازچه", "کنجد"]
  },
  {
    id: "hummus",
    name: "Lebanese Hummus & Tahini Bowl",
    nativeName: "حمص لبنانی با روغن زیتون بکر",
    nameFa: "حمص لبنانی با روغن زیتون بکر",
    origin: "Lebanon",
    originFa: "لبنان",
    region: "Middle East",
    regionFa: "خاورمیانه",
    emoji: "🧆",
    description: "Silky smooth whipped chickpeas folded with roasted sesame tahini, fresh lemon juice, crushed garlic, and drizzled with cold-pressed olive oil.",
    descriptionFa: "نخود پخته کرمی پوره‌شده با ارده کنجد بو داده، آب‌لیموی تازه، سیر له شده و روغن زیتون فرابکر مدیترانه‌ای.",
    culturalBackground: "A cornerstone of Levantine mezze dining for centuries, symbolizing hospitality and communal sharing across the Mediterranean.",
    culturalBackgroundFa: "پایه اصلی مزه مدیترانه‌ای که نماد بخشندگی، سلامت و دورهمی شاداب در فرهنگ شام و خاورمیانه است.",
    calories: 220,
    protein: 9,
    carbs: 18,
    fat: 13,
    sodium: 280,
    healthScore: 91,
    healthRatingLabel: "A - Excellent",
    servingSize: "1/2 cup (130g)",
    servingSizeFa: "نصف پیمانه (۱۳۰ گرم)",
    funFact: "Combining sesame tahini with chickpeas creates a complete amino acid profile, matching meat protein quality.",
    funFactFa: "ترکیب ارده کنجد با نخود، پروفایل اسیدهای آمینه ضروری را تکمیل کرده و کیفیتی معادل پروتئین گوشت پدید می‌آورد.",
    summary: "Heart-healthy unsaturated fats, plant proteins, and soluble fibers help stabilize cholesterol and regulate post-meal blood glucose.",
    summaryFa: "چربی‌های غیراشباع مفید قلب، فیبر محلول کاهنده کلسترول و شاخص گلیسمی بسیار پایین برای تثبیت قند خون.",
    priceToman: 390000,
    priceUSD: 1.70,
    ingredientCosts: [
      { name: "Cooked Chickpeas (100g)", amount: "100g", costToman: 110000, costUSD: 0.48 },
      { name: "Sesame Tahini (30g)", amount: "30g", costToman: 140000, costUSD: 0.61 },
      { name: "Cold-Pressed Extra Virgin Olive Oil (15ml)", amount: "15ml", costToman: 90000, costUSD: 0.39 },
      { name: "Fresh Lemon Juice & Garlic", amount: "fresh", costToman: 50000, costUSD: 0.22 }
    ],
    ingredientCostsFa: [
      { name: "نخود مرغوب پخته و پوست‌کنده (۱۰۰ گرم)", amount: "۱۰۰ گرم", costToman: 110000, costUSD: 0.48 },
      { name: "ارده کنجد خالص کنجدی (۳۰ گرم)", amount: "۳۰ گرم", costToman: 140000, costUSD: 0.61 },
      { name: "روغن زیتون فرابکر پرس سرد (۱۵ میلی‌لیتر)", amount: "۱۵ میلی‌لیتر", costToman: 90000, costUSD: 0.39 },
      { name: "آب لیموترش تازه شیراز و سیر", amount: "تازه", costToman: 50000, costUSD: 0.22 }
    ],
    nutritionalHighlights: [
      "Complete plant-based amino acid profile",
      "High in heart-protective monounsaturated oleic acid",
      "Excellent source of prebiotic dietary fiber"
    ],
    nutritionalHighlightsFa: [
      "پروفایل کامل اسیدهای آمینه گیاهی",
      "سرشار از اسید اولئیک روغن زیتون حامی قلب",
      "منبع عالی فیبر پری‌بیوتیک"
    ],
    nutritionalWarnings: [
      "Relatively calorie-dense due to tahini and olive oil"
    ],
    nutritionalWarningsFa: [
      "به دلیل ارده و روغن زیتون تراکم کالری نسبتاً بالایی دارد"
    ],
    ingredientsList: ["Chickpeas", "Tahini (Sesame Paste)", "Olive Oil", "Lemon Juice", "Garlic", "Sea Salt", "Cumin"],
    ingredientsListFa: ["نخود", "ارده کنجد", "روغن زیتون فرابکر", "آب لیمو", "سیر", "نمک دریا", "زیره"]
  },
  {
    id: "pasta_pomodoro",
    name: "Italian Pasta al Pomodoro & Basilico",
    nativeName: "پاستا پومودورو با گوجه سان‌مارزانو و ریحان",
    nameFa: "پاستا پومودورو با گوجه سان‌مارزانو و ریحان",
    origin: "Italy",
    originFa: "ایتالیا",
    region: "Europe",
    regionFa: "اروپا",
    emoji: "🍝",
    description: "Classic Neapolitan al dente spaghetti tossed in a sweet slow-simmered San Marzano tomato sauce, fresh fragrant basil, and aged Parmigiano.",
    descriptionFa: "اسپاگتی اصیل ایتالیایی آل‌دنته همراه با سس گوجه‌فرنگی شیرین سان‌مارزانو، برگ ریحان معطر و پنیر پارمیجانو رنده شده.",
    culturalBackground: "The hallmark of Italian cucina povera ('humble cuisine')—highlighting how just four pristine ingredients create culinary perfection.",
    culturalBackgroundFa: "نماد مکتب آشپزی اصیل ایتالیا که نشان می‌دهد چگونه ترکیب چند ماده اولیه باکیفیت شاهکاری جاودانه خلق می‌کند.",
    calories: 380,
    protein: 14,
    carbs: 64,
    fat: 8,
    sodium: 360,
    healthScore: 84,
    healthRatingLabel: "B - Good",
    servingSize: "1 plate (280g)",
    servingSizeFa: "۱ بشقاب (۲۸۰ گرم)",
    funFact: "Cooking tomatoes in olive oil dramatically boosts the bioavailability of lycopene, a potent cancer-preventing carotenoid.",
    funFactFa: "پختن گوجه‌فرنگی در روغن زیتون جذب آنتی‌اکسیدان لیکوپن را به شکل چشمگیری در بدن چند برابر می‌کند.",
    summary: "Clean source of complex energy with powerful lycopene antioxidants and heart-protective extra virgin olive oil.",
    summaryFa: "منبع تمیز انرژی با کربوهیدرات پیچیده، لیکوپن ضدسرطان و اسیدهای چرب محافظ قلب.",
    priceToman: 520000,
    priceUSD: 2.26,
    ingredientCosts: [
      { name: "Durum Wheat Spaghetti (100g)", amount: "100g", costToman: 130000, costUSD: 0.57 },
      { name: "Crushed Plum Tomatoes (150g)", amount: "150g", costToman: 150000, costUSD: 0.65 },
      { name: "Parmigiano-Reggiano Cheese (20g)", amount: "20g", costToman: 150000, costUSD: 0.65 },
      { name: "Extra Virgin Olive Oil & Fresh Basil", amount: "fresh", costToman: 90000, costUSD: 0.39 }
    ],
    ingredientCostsFa: [
      { name: "اسپاگتی گندم دوروم سمولینا (۱۰۰ گرم)", amount: "۱۰۰ گرم", costToman: 130000, costUSD: 0.57 },
      { name: "سس گوجه‌فرنگی دست‌چین (۱۵۰ گرم)", amount: "۱۵۰ گرم", costToman: 150000, costUSD: 0.65 },
      { name: "پنیر پارمیجانو رنده شده (۲۰ گرم)", amount: "۲۰ گرم", costToman: 150000, costUSD: 0.65 },
      { name: "روغن زیتون فرابکر و ریحان تازه ایتالیایی", amount: "تازه", costToman: 90000, costUSD: 0.39 }
    ],
    nutritionalHighlights: [
      "Supercharged lycopene antioxidant payload",
      "Low in saturated fats and cholesterol-free base",
      "High satiety index from al dente durum semolina"
    ],
    nutritionalHighlightsFa: [
      "سرشار از آنتی‌اکسیدان قدرتمند لیکوپن",
      "چربی اشباع بسیار پایین و بدون کلسترول مضر",
      "شاخص سیری مناسب به دلیل پخت آل‌دنته گندم دوروم"
    ],
    nutritionalWarnings: [
      "High carbohydrate proportion, pair with protein if on a low-carb diet"
    ],
    nutritionalWarningsFa: [
      "کربوهیدرات بالا؛ در صورت رژیم لوکارب بهتر است با پروتئین همراه شود"
    ],
    ingredientsList: ["Durum Semolina Spaghetti", "Plum Tomatoes", "Garlic", "Extra Virgin Olive Oil", "Fresh Basil", "Parmigiano Cheese", "Sea Salt"],
    ingredientsListFa: ["اسپاگتی دوروم", "گوجه‌فرنگی", "سیر", "روغن زیتون فرابکر", "ریحان تازه", "پنیر پارمسان", "نمک دریا"]
  },
  {
    id: "tacos",
    name: "Mexican Street Tacos al Pastor",
    nativeName: "تاکو مکزیکی با ذرت و آووکادو",
    nameFa: "تاکو ذرت اصیل مکزیکی با آووکادو",
    origin: "Mexico",
    originFa: "مکزیک",
    region: "Americas",
    regionFa: "قاره آمریکا",
    emoji: "🌮",
    description: "Warm artisanal corn tortillas filled with spiced marinated meat, diced white onions, fresh cilantro, salsa verde, and creamy avocado.",
    descriptionFa: "نان ترتیلای ذرت سنتی پر شده با گوشت طعم‌دار مکزیکی، پیاز نگینی، گشنیز تازه، سس سالسا ورد و تکه‌های آووکادو.",
    culturalBackground: "A fusion born from Lebanese immigrants who brought vertical spit-roasting (shawarma) to Mexico in the early 20th century, adapted with local chilies.",
    culturalBackgroundFa: "تلفیقی شگفت‌انگیز که در اوایل قرن بیستم با ورود مهاجران لبنانی و تلفیق با فلفل‌ها و ترتیلای ذرت مکزیک پدید آمد.",
    calories: 360,
    protein: 24,
    carbs: 32,
    fat: 15,
    sodium: 420,
    healthScore: 86,
    healthRatingLabel: "B - Good",
    servingSize: "2 tacos (220g)",
    servingSizeFa: "۲ تاکو (۲۲۰ گرم)",
    funFact: "Corn tortillas are nixtamalized (soaked in limestone water), which unlocks vitamin B3 (niacin) and calcium that raw corn lacks.",
    funFactFa: "نان ترتیلا با فرآیند باستانی نیکستامالیزاسیون تهیه می‌شود که کلسیم و نیاسین ذرت را برای بدن قابل جذب می‌کند.",
    summary: "Balanced balance of corn carbohydrates, lean protein, and healthy monounsaturated fats from avocado.",
    summaryFa: "ترکیب متعادل فیبر ذرت بدون گلوتن، پروتئین خالص و اسیدهای چرب سالم آووکادو.",
    priceToman: 710000,
    priceUSD: 3.08,
    ingredientCosts: [
      { name: "Spiced Marinated Meat (120g)", amount: "120g", costToman: 410000, costUSD: 1.78 },
      { name: "Nixtamalized Corn Tortillas (2 pcs)", amount: "2 pcs", costToman: 100000, costUSD: 0.43 },
      { name: "Avocado & Tomatillo Salsa", amount: "50g", costToman: 150000, costUSD: 0.65 },
      { name: "White Onions & Fresh Cilantro", amount: "fresh", costToman: 50000, costUSD: 0.22 }
    ],
    ingredientCostsFa: [
      { name: "گوشت طعم‌دار ادویه‌کاری‌شده (۱۲۰ گرم)", amount: "۱۲۰ گرم", costToman: 410000, costUSD: 1.78 },
      { name: "نان ترتیلا ذرت دست‌ساز (۲ عدد)", amount: "۲ عدد", costToman: 100000, costUSD: 0.43 },
      { name: "آووکادو تازه و سس سالسا (۵۰ گرم)", amount: "۵۰ گرم", costToman: 150000, costUSD: 0.65 },
      { name: "پیاز سفید نگینی، گشنیز و لیمو", amount: "تازه", costToman: 50000, costUSD: 0.22 }
    ],
    nutritionalHighlights: [
      "Gluten-free traditional corn tortillas with bioavailable calcium",
      "Monounsaturated fatty acids from fresh avocado",
      "High protein per portion (24g)"
    ],
    nutritionalHighlightsFa: [
      "ترتیلا ذرت کاملاً بدون گلوتن با کلسیم فعال",
      "چربی‌های مفید قلبی از آووکادو تازه",
      "۲۴ گرم پروتئین به ازای هر وعده"
    ],
    nutritionalWarnings: [
      "Check sodium levels in commercial salsas"
    ],
    nutritionalWarningsFa: [
      "در صورت مصرف سالساهای آماده، به میزان سدیم دقت کنید"
    ],
    ingredientsList: ["Marinated Pork/Beef", "Corn Tortillas", "Avocado", "Tomatillo", "White Onion", "Cilantro", "Lime Juice", "Achiote Chili"],
    ingredientsListFa: ["گوشت طعم‌دار", "نان ذرت ترتیلا", "آووکادو", "سس سالسا", "پیاز سفید", "گشنیز", "آب لیمو", "فلفل چیلی"]
  },
  {
    id: "injera",
    name: "Ethiopian Injera & Lentil Wat",
    nativeName: "نان اینجرا اتیوپی با خوراک عدس",
    nameFa: "نان اینجرا اتیوپی با خوراک عدس",
    origin: "Ethiopia",
    originFa: "اتیوپی",
    region: "Africa",
    regionFa: "آفریقا",
    emoji: "🥞",
    description: "Spongy sourdough fermented flatbread made from ancient teff grain, topped with spicy slow-simmered red lentils (Misir Wat).",
    descriptionFa: "نان اسفنجی تخمیری تهیه شده از دانه باستانی تف (Teff) همراه با خوراک پرادویه عدس قرمز (میسیر وات).",
    culturalBackground: "Injera serves as plate, utensil, and food in Ethiopian dining, where diners eat communally from one shared 'gebeta' platter to foster unity.",
    culturalBackgroundFa: "در اتیوپی اینجرا هم بشقاب، هم قاشق و هم غذاست؛ نماد همبستگی که همگی از یک سینی مشترک میل می‌کنند.",
    calories: 290,
    protein: 15,
    carbs: 48,
    fat: 4,
    sodium: 310,
    healthScore: 93,
    healthRatingLabel: "A - Excellent",
    servingSize: "1 portion (260g)",
    servingSizeFa: "۱ سهم (۲۶۰ گرم)",
    funFact: "Teff grain is the smallest grain in the world (1/150th size of wheat) but contains 5x the iron and calcium of standard wheat.",
    funFactFa: "دانه تف ریزترین غله جهان است (یک‌صد و پنجاهم گندم) اما ۵ برابر گندم آهن و کلسیم دارد.",
    summary: "A wholesome fermented ancient grain meal that is naturally vegan, gluten-free, rich in prebiotic fiber, and packed with plant iron.",
    summaryFa: "یک وعده غذایی باستانی کاملاً گیاهی، بدون گلوتن، سرشار از آهن و فیبر پری‌بیوتیک مفید برای دستگاه گوارش.",
    priceToman: 400000,
    priceUSD: 1.74,
    ingredientCosts: [
      { name: "Ancient Teff Flour (80g)", amount: "80g", costToman: 160000, costUSD: 0.70 },
      { name: "Red Lentils (80g)", amount: "80g", costToman: 110000, costUSD: 0.48 },
      { name: "Berbere Spice Blend & Garlic", amount: "portion", costToman: 70000, costUSD: 0.30 },
      { name: "Onions & Vegetable Oil", amount: "portion", costToman: 60000, costUSD: 0.26 }
    ],
    ingredientCostsFa: [
      { name: "آرد دانه باستانی تف (۸۰ گرم)", amount: "۸۰ گرم", costToman: 160000, costUSD: 0.70 },
      { name: "عدس قرمز پخته دال عدس (۸۰ گرم)", amount: "۸۰ گرم", costToman: 110000, costUSD: 0.48 },
      { name: "ادویه بربره اتیوپی و سیر تازه", amount: "سهم", costToman: 70000, costUSD: 0.30 },
      { name: "پیاز داغ و روغن گیاهی سالم", amount: "سهم", costToman: 60000, costUSD: 0.26 }
    ],
    nutritionalHighlights: [
      "Naturally 100% gluten-free and gut-fermented",
      "Remarkable iron and calcium content from teff",
      "High fiber (11g) promotes long-lasting energy"
    ],
    nutritionalHighlightsFa: [
      "۱۰۰٪ بدون گلوتن و تخمیر شده به‌صورت طبیعی",
      "آهن و کلسیم فوق‌العاده بالا از دانه تف",
      "۱۱ گرم فیبر برای انرژی پایدار و کنترل قند"
    ],
    nutritionalWarnings: [
      "Sourdough fermentation produces a distinctive tart flavor"
    ],
    nutritionalWarningsFa: [
      "تخمیر طبیعی طعمی ویژه و ترش‌مزه به نان می‌دهد"
    ],
    ingredientsList: ["Teff Flour", "Red Lentils", "Berbere Spice", "Garlic", "Ginger", "Red Onion", "Vegetable Broth"],
    ingredientsListFa: ["آرد تف", "دال عدس قرمز", "ادویه بربره", "سیر", "زنجبیل", "پیاز قرمز", "عصاره سبزیجات"]
  },
  // --- Middle East ---
  {
    id: "falafel_tahini",
    name: "Falafel & Tahini Plate",
    nameFa: "بشقاب فلافل و ارده لبنانی",
    origin: "Lebanon",
    originFa: "لبنان",
    region: "Middle East",
    regionFa: "خاورمیانه",
    emoji: "🧆",
    description: "Crisp herb-packed chickpea fritters served with creamy lemon tahini, pickled turnips, and chopped parsley tomato salad.",
    descriptionFa: "فلافل ترد نخود و سبزیجات معطر همراه با سس ارده و لیمو، ترشی شلغم و سالاد تازه جعفری و گوجه.",
    culturalBackground: "A beloved Levantine street staple rich in plant protein and Mediterranean herbs.",
    culturalBackgroundFa: "غذای خیابانی محبوب شامات، سرشار از پروتئین گیاهی و سبزیجات مدیترانه‌ای.",
    calories: 410, protein: 16, carbs: 46, fat: 18, sodium: 540,
    healthScore: 84, healthRatingLabel: "A - Excellent",
    servingSize: "1 plate (290g, 5 falafel)", servingSizeFa: "۱ بشقاب (۲۹۰ گرم، ۵ عدد فلافل)",
    funFact: "Traditional Lebanese falafel uses soaked uncooked chickpeas—never canned—for its airy center.",
    funFactFa: "فلافل اصیل لبنانی با نخود خیس‌خورده خام تهیه می‌شود تا بافتی سبک و پفکی داشته باشد.",
    summary: "Plant-based meal high in soluble fiber, folate, and calcium from sesame tahini.",
    summaryFa: "وعده گیاهی سرشار از فیبر محلول، فولات و کلسیم طبیعی کنجد.",
    priceToman: 520000, priceUSD: 2.26,
    ingredientCosts: [{ name: "Chickpeas & Herbs", amount: "180g", costToman: 320000, costUSD: 1.39 }, { name: "Tahini & Salad", amount: "110g", costToman: 200000, costUSD: 0.87 }],
    nutritionalHighlights: ["High plant fiber", "Calcium from sesame tahini"], nutritionalWarnings: ["Moderate sodium from pickles"],
    ingredientsList: ["Chickpeas", "Parsley", "Cilantro", "Garlic", "Cumin", "Tahini", "Lemon Juice"],
    ingredientsListFa: ["نخود", "جعفری", "گشنیز", "سیر", "زیره", "ارده", "آبلیمو"]
  },
  {
    id: "chicken_shawarma",
    name: "Chicken Shawarma Bowl",
    nameFa: "کاسه شاورما مرغ گریل",
    origin: "Levant",
    originFa: "شامات",
    region: "Middle East",
    regionFa: "خاورمیانه",
    emoji: "🥙",
    description: "Warm spiced chicken strips over aromatic basmati rice with crisp cucumbers, sumac onions, and light garlic yogurt sauce.",
    descriptionFa: "تکه‌های مرغ مزه‌دار شده با ادویه شاورما روی برنج باسماتی همراه خیار، پیاز سماقی و سس ماست و سیر.",
    culturalBackground: "Inspired by slow-roasted vertical spit grilling across Syria, Jordan, and Lebanon.",
    culturalBackgroundFa: "الهام‌گرفته از کباب عمودی سنتی در سوریه، اردن و لبنان.",
    calories: 510, protein: 39, carbs: 49, fat: 17, sodium: 610,
    healthScore: 86, healthRatingLabel: "A - Excellent",
    servingSize: "1 bowl (380g)", servingSizeFa: "۱ کاسه (۳۸۰ گرم)",
    funFact: "Sumac gives shawarma onions their bright citrus tang without adding extra juice.",
    funFactFa: "سماق طعم ترش و دلچسب پیاز شاورما را بدون نیاز به آبلیمو ایجاد می‌کند.",
    summary: "High-protein balanced bowl combining lean poultry, complex carbs, and probiotic yogurt.",
    summaryFa: "کاسه متوازن و پرپروتئین با مرغ کم‌چرب، برنج و ماست پروبیوتیک.",
    priceToman: 780000, priceUSD: 3.39,
    ingredientCosts: [{ name: "Spiced Chicken Thigh", amount: "160g", costToman: 520000, costUSD: 2.26 }, { name: "Rice & Garlic Yogurt", amount: "220g", costToman: 260000, costUSD: 1.13 }],
    nutritionalHighlights: ["39g lean protein", "Balanced post-workout carbs"], nutritionalWarnings: ["Moderate sodium from marinade"],
    ingredientsList: ["Chicken", "Basmati Rice", "Greek Yogurt", "Garlic", "Sumac", "Cucumber", "Paprika"],
    ingredientsListFa: ["مرغ", "برنج باسماتی", "ماست یونانی", "سیر", "سماق", "خیار", "پاپریکا"]
  },
  {
    id: "shakshuka_eggs",
    name: "Shakshuka with Sourdough",
    nameFa: "شکشوکا با نان خمیر ترش",
    origin: "Tunisia",
    originFa: "تونس",
    region: "Middle East",
    regionFa: "خاورمیانه",
    emoji: "🍳",
    description: "Three softly poached eggs simmered in a smoky spiced tomato, roasted red pepper, and cumin sauce with toasted sourdough.",
    descriptionFa: "سه عدد تخم‌مرغ عسلی در سس گرم گوجه، فلفل دلمه‌ای کبابی و زیره همراه با نان برشته خمیر ترش.",
    culturalBackground: "A North African and Middle Eastern breakfast classic shared straight from a cast-iron skillet.",
    culturalBackgroundFa: "صبحانه کلاسیک شمال آفریقا و خاورمیانه که مستقیم در ماهیتابه چدنی سرو می‌شود.",
    calories: 365, protein: 21, carbs: 30, fat: 18, sodium: 490,
    healthScore: 90, healthRatingLabel: "A - Excellent",
    servingSize: "1 skillet + 1 slice (310g)", servingSizeFa: "۱ تابه کوچک + ۱ برش نان (۳۱۰ گرم)",
    funFact: "Simmering tomatoes in olive oil boosts bioavailable lycopene up to 4×.",
    funFactFa: "پختن گوجه در روغن زیتون جذب آنتی‌اکسیدان لیکوپن را تا ۴ برابر افزایش می‌دهد.",
    summary: "Micronutrient-dense breakfast rich in choline, vitamin C, and heart-healthy olive oil.",
    summaryFa: "صبحانه مغذی سرشار از کولین، ویتامین C و روغن زیتون فرابکر.",
    priceToman: 560000, priceUSD: 2.43,
    ingredientCosts: [{ name: "Eggs & Tomatoes", amount: "240g", costToman: 390000, costUSD: 1.70 }, { name: "Sourdough & Olive Oil", amount: "70g", costToman: 170000, costUSD: 0.74 }],
    nutritionalHighlights: ["High lycopene & vitamin C", "Complete egg protein"], nutritionalWarnings: [],
    ingredientsList: ["Eggs", "Tomatoes", "Red Bell Pepper", "Olive Oil", "Cumin", "Smoked Paprika", "Sourdough"],
    ingredientsListFa: ["تخم‌مرغ", "گوجه فرنگی", "فلفل دلمه‌ای قرمز", "روغن زیتون", "زیره", "پاپریکا دودی", "نان خمیر ترش"]
  },
  // --- Asia ---
  {
    id: "japanese_ramen",
    name: "Chicken Shoyu Ramen",
    nameFa: "رامن شویو مرغ ژاپنی",
    origin: "Japan",
    originFa: "ژاپن",
    region: "Asia",
    regionFa: "آسیا",
    emoji: "🍜",
    description: "Clear savory soy-ginger broth with springy ramen noodles, seared chicken breast, soft-boiled egg, scallions, and nori.",
    descriptionFa: "آبگوشت شفاف سویا و زنجبیل با نودل رامن، سینه مرغ گریل، تخم‌مرغ عسلی، پیازچه و جلبک نوری.",
    culturalBackground: "Tokyo’s signature comfort bowl perfected over a century of broth craft.",
    culturalBackgroundFa: "سوپ نودل کلاسیک توکیو با پیشینه بیش از یک قرن هنر پخت عصاره.",
    calories: 485, protein: 32, carbs: 58, fat: 13, sodium: 920,
    healthScore: 76, healthRatingLabel: "B - Good",
    servingSize: "1 large bowl (480g)", servingSizeFa: "۱ کاسه بزرگ (۴۸۰ گرم)",
    funFact: "The word shoyu simply means soy sauce—ramen’s original Tokyo seasoning base.",
    funFactFa: "شویو در زبان ژاپنی به معنی سس سویا است که پایه اصلی رامن توکیو است.",
    summary: "Lighter than creamy tonkotsu while delivering 32g of protein and energizing carbs.",
    summaryFa: "سبک‌تر از رامن‌های خامه‌ای با ۳۲ گرم پروتئین و کربوهیدرات انرژی‌بخش.",
    priceToman: 980000, priceUSD: 4.26,
    ingredientCosts: [{ name: "Ramen Noodles & Broth", amount: "320g", costToman: 480000, costUSD: 2.09 }, { name: "Chicken & Egg", amount: "160g", costToman: 500000, costUSD: 2.17 }],
    nutritionalHighlights: ["High protein (32g)", "Warming ginger & scallions"], nutritionalWarnings: ["High sodium—sip broth moderately"],
    ingredientsList: ["Ramen Noodles", "Chicken Breast", "Soft-Boiled Egg", "Soy Sauce", "Ginger", "Scallion", "Nori"],
    ingredientsListFa: ["نودل رامن", "سینه مرغ", "تخم‌مرغ عسلی", "سس سویا", "زنجبیل", "پیازچه", "نوری"]
  },
  {
    id: "korean_bibimbap",
    name: "Beef & Veggie Bibimbap",
    nameFa: "بیبیمباپ گوشت و سبزیجات کره",
    origin: "South Korea",
    originFa: "کره جنوبی",
    region: "Asia",
    regionFa: "آسیا",
    emoji: "🍚",
    description: "Warm short-grain rice topped with marinated lean beef, sautéed spinach, carrots, bean sprouts, fried egg, and gochujang.",
    descriptionFa: "برنج گرم دانه‌کوتاه همراه با گوشت کم‌چرب مزه‌دار، اسفناج، هویج، جوانه ماش، تخم‌مرغ و سس گوچوجانگ.",
    culturalBackground: "Literally ‘mixed rice’, designed to showcase five contrasting colors and textures.",
    culturalBackgroundFa: "به معنای «برنج مخلوط» است که پنج رنگ و بافت متفاوت را در یک کاسه گرد می‌آورد.",
    calories: 540, protein: 30, carbs: 64, fat: 17, sodium: 680,
    healthScore: 88, healthRatingLabel: "A - Excellent",
    servingSize: "1 bowl (420g)", servingSizeFa: "۱ کاسه (۴۲۰ گرم)",
    funFact: "In traditional dolsot bibimbap, the scorching stone bowl crisps the bottom rice into nurungji.",
    funFactFa: "در نسخه سنگی، کاسه داغ ته‌دیگ برشته‌ای به نام نورونگجی زیر برنج می‌سازد.",
    summary: "Well-rounded Korean meal packed with diverse vegetables, iron, and balanced macros.",
    summaryFa: "وعده کامل کره‌ای با تنوع بالای سبزیجات، آهن و درشت‌مغذی‌های متعادل.",
    priceToman: 1050000, priceUSD: 4.57,
    ingredientCosts: [{ name: "Lean Beef & Egg", amount: "150g", costToman: 670000, costUSD: 2.91 }, { name: "Rice & Vegetables", amount: "270g", costToman: 380000, costUSD: 1.65 }],
    nutritionalHighlights: ["5 vegetable varieties", "Balanced iron & protein"], nutritionalWarnings: ["Moderate sodium from gochujang"],
    ingredientsList: ["Short-Grain Rice", "Beef", "Spinach", "Carrots", "Bean Sprouts", "Egg", "Gochujang"],
    ingredientsListFa: ["برنج دانه‌کوتاه", "گوشت گاو", "اسفناج", "هویج", "جوانه ماش", "تخم‌مرغ", "گوچوجانگ"]
  },
  {
    id: "thai_pad_thai",
    name: "Chicken Pad Thai",
    nameFa: "پد تای مرغ تایلندی",
    origin: "Thailand",
    originFa: "تایلند",
    region: "Asia",
    regionFa: "آسیا",
    emoji: "🥢",
    description: "Wok-tossed flat rice noodles with chicken, scrambled egg, crunchy bean sprouts, tamarind-lime glaze, and crushed peanuts.",
    descriptionFa: "نودل برنجی تفت‌داده شده با مرغ، تخم‌مرغ، جوانه ماش، سس تمرهندی و لیمو همراه بادام‌زمینی خردشده.",
    culturalBackground: "Thailand’s iconic sweet-sour-savory noodle dish balancing tamarind, palm sugar, and lime.",
    culturalBackgroundFa: "نودل نمادین تایلند با تعادل طعم ترش، شیرین و شور تمرهندی و لیموترش.",
    calories: 520, protein: 27, carbs: 63, fat: 18, sodium: 740,
    healthScore: 78, healthRatingLabel: "B - Good",
    servingSize: "1 plate (360g)", servingSizeFa: "۱ بشقاب (۳۶۰ گرم)",
    funFact: "Rice noodles make authentic Pad Thai naturally wheat-free.",
    funFactFa: "نودل برنجی باعث می‌شود پد تای اصیل به‌طور طبیعی بدون گندم باشد.",
    summary: "Quick-energy noodle dish combining lean chicken and heart-friendly roasted peanuts.",
    summaryFa: "وعده انرژی‌بخش با مرغ کم‌چرب و چربی‌های مفید بادام‌زمینی.",
    priceToman: 890000, priceUSD: 3.87,
    ingredientCosts: [{ name: "Chicken & Egg", amount: "140g", costToman: 460000, costUSD: 2.00 }, { name: "Rice Noodles & Tamarind", amount: "220g", costToman: 430000, costUSD: 1.87 }],
    nutritionalHighlights: ["Gluten-free rice noodles", "27g protein"], nutritionalWarnings: ["Moderate added sugar & sodium"],
    ingredientsList: ["Rice Noodles", "Chicken", "Egg", "Tamarind", "Peanuts", "Bean Sprouts", "Lime"],
    ingredientsListFa: ["نودل برنج", "مرغ", "تخم‌مرغ", "تمرهندی", "بادام‌زمینی", "جوانه ماش", "لیمو"]
  },
  {
    id: "indian_tikka_masala",
    name: "Chicken Tikka Masala",
    nameFa: "چیکن تیکا ماسالا هندی",
    origin: "India",
    originFa: "هند",
    region: "Asia",
    regionFa: "آسیا",
    emoji: "🍛",
    description: "Charred yogurt-marinated chicken chunks simmered in a velvety spiced tomato-ginger sauce, served with steamed basmati.",
    descriptionFa: "تکه‌های مرغ کبابی مزه‌دار شده با ماست در سس خامه‌ای گوجه و ادویه‌های هندی همراه برنج باسماتی.",
    culturalBackground: "One of the world’s most celebrated curry dishes blending tandoor smoke and warm garam masala.",
    culturalBackgroundFa: "یکی از مشهورترین خوراک‌های کاری جهان با ترکیب عطر تنوری و ادویه گرم ماسالا.",
    calories: 560, protein: 34, carbs: 52, fat: 23, sodium: 690,
    healthScore: 79, healthRatingLabel: "B - Good",
    servingSize: "1 plate (380g)", servingSizeFa: "۱ بشقاب (۳۸۰ گرم)",
    funFact: "Turmeric, ginger, and garlic in the marinade deliver potent anti-inflammatory polyphenols.",
    funFactFa: "زردچوبه، زنجبیل و سیر موجود در سس سرشار از ترکیبات ضدالتهابی طبیعی هستند.",
    summary: "Comforting spiced dish delivering high protein and antioxidant-rich tomato curry.",
    summaryFa: "خوراک پرادویه و پرپروتئین با سس گوجه سرشار از آنتی‌اکسیدان.",
    priceToman: 920000, priceUSD: 4.00,
    ingredientCosts: [{ name: "Chicken & Yogurt", amount: "170g", costToman: 540000, costUSD: 2.35 }, { name: "Tomato Curry & Rice", amount: "210g", costToman: 380000, costUSD: 1.65 }],
    nutritionalHighlights: ["34g protein", "Rich in turmeric & ginger"], nutritionalWarnings: ["Moderate saturated fat if cream-heavy"],
    ingredientsList: ["Chicken", "Tomatoes", "Greek Yogurt", "Garam Masala", "Turmeric", "Ginger", "Basmati Rice"],
    ingredientsListFa: ["مرغ", "گوجه فرنگی", "ماست", "گارام ماسالا", "زردچوبه", "زنجبیل", "برنج باسماتی"]
  },
  // --- Europe ---
  {
    id: "greek_chicken_salad",
    name: "Greek Salad & Grilled Chicken",
    nameFa: "سالاد یونانی با مرغ گریل",
    origin: "Greece",
    originFa: "یونان",
    region: "Europe",
    regionFa: "اروپا",
    emoji: "🥗",
    description: "Juicy tomatoes, crisp cucumber, Kalamata olives, red onion, oregano feta, and lemon-herb grilled chicken breast.",
    descriptionFa: "گوجه آبدار، خیار ترد، زیتون کالاماتا، پیاز قرمز، پنیر فتا و سینه مرغ گریل شده با پونه کوهی.",
    culturalBackground: "Rooted in the Mediterranean diet—consistently ranked among the healthiest eating patterns globally.",
    culturalBackgroundFa: "برپایه رژیم مدیترانه‌ای؛ یکی از سالم‌ترین الگوهای تغذیه در سراسر جهان.",
    calories: 380, protein: 35, carbs: 14, fat: 20, sodium: 610,
    healthScore: 95, healthRatingLabel: "A - Excellent",
    servingSize: "1 large bowl (340g)", servingSizeFa: "۱ کاسه بزرگ (۳۴۰ گرم)",
    funFact: "Authentic village salad (Horiatiki) never includes lettuce.",
    funFactFa: "در سالاد اصیل روستایی یونان هیچ‌گاه از کاهو استفاده نمی‌شود.",
    summary: "Low-carb, high-protein Mediterranean plate overflowing with monounsaturated olive fats.",
    summaryFa: "بشقاب کم‌کربوهیدرات و پرپروتئین سرشار از چربی‌های سالم روغن زیتون.",
    priceToman: 740000, priceUSD: 3.22,
    ingredientCosts: [{ name: "Chicken Breast & Feta", amount: "180g", costToman: 510000, costUSD: 2.22 }, { name: "Veggies & Olive Oil", amount: "160g", costToman: 230000, costUSD: 1.00 }],
    nutritionalHighlights: ["35g lean protein", "Low net carbs (10g)"], nutritionalWarnings: ["Moderate sodium from feta & olives"],
    ingredientsList: ["Chicken Breast", "Tomatoes", "Cucumber", "Feta Cheese", "Kalamata Olives", "Olive Oil", "Oregano"],
    ingredientsListFa: ["سینه مرغ", "گوجه", "خیار", "پنیر فتا", "زیتون", "روغن زیتون", "پونه کوهی"]
  },
  {
    id: "pizza_margherita",
    name: "Neapolitan Margherita Pizza",
    nameFa: "پیتزا مارگاریتا ناپلی",
    origin: "Italy",
    originFa: "ایتالیا",
    region: "Europe",
    regionFa: "اروپا",
    emoji: "🍕",
    description: "Thin wood-fired sourdough crust topped with San Marzano tomato sauce, fresh buffalo mozzarella, basil, and olive oil.",
    descriptionFa: "خمیر نازک تنوری با سس گوجه سن مارزانو، موزارلای تازه، ریحان معطر و روغن زیتون فرابکر.",
    culturalBackground: "Created in Naples in 1889 in honor of Queen Margherita, mirroring the Italian flag colors.",
    culturalBackgroundFa: "خلق‌شده در ناپل در سال ۱۸۸۹ به افتخار ملکه مارگاریتا با الهام از رنگ‌های پرچم ایتالیا.",
    calories: 590, protein: 24, carbs: 72, fat: 22, sodium: 780,
    healthScore: 72, healthRatingLabel: "B - Good",
    servingSize: "1/2 artisan pie (280g)", servingSizeFa: "نصف پیتزا تنوری (۲۸۰ گرم)",
    funFact: "Slow-fermented Neapolitan dough is far lighter and easier to digest than fast-risen crusts.",
    funFactFa: "خمیر آرام‌تخمیر ناپلی بسیار سبک‌تر و خوش‌هضم‌تر از خمیرهای صنعتی است.",
    summary: "Classic Italian favorite with moderate protein and simple whole-food ingredients.",
    summaryFa: "پیتزای کلاسیک ایتالیایی با مواد اولیه ساده و طبیعی.",
    priceToman: 860000, priceUSD: 3.74,
    ingredientCosts: [{ name: "Fermented Dough & Sauce", amount: "190g", costToman: 340000, costUSD: 1.48 }, { name: "Fresh Mozzarella & Basil", amount: "90g", costToman: 520000, costUSD: 2.26 }],
    nutritionalHighlights: ["Minimal simple ingredients", "Good calcium from mozzarella"], nutritionalWarnings: ["Higher refined carbs & sodium"],
    ingredientsList: ["00 Flour Dough", "San Marzano Tomatoes", "Fresh Mozzarella", "Basil", "Extra Virgin Olive Oil"],
    ingredientsListFa: ["خمیر تنوری", "سس گوجه", "پنیر موزارلا تازه", "ریحان", "روغن زیتون"]
  },
  {
    id: "spanish_paella",
    name: "Seafood Paella",
    nameFa: "پائیا دریایی اسپانیا",
    origin: "Spain",
    originFa: "اسپانیا",
    region: "Europe",
    regionFa: "اروپا",
    emoji: "🥘",
    description: "Saffron-infused short-grain Bomba rice simmered with shrimp, mussels, peas, sweet peppers, and smoked paprika.",
    descriptionFa: "برنج کوتاه بومبا دم‌کشیده با زعفران، میگو، صدف، نخودفرنگی، فلفل شیرین و پاپریکا دودی.",
    culturalBackground: "Valencia’s celebratory Sunday dish cooked wide and shallow over open flames.",
    culturalBackgroundFa: "غذای سنتی روزهای یکشنبه در والنسیا که در تابه پهن و کم‌عمق پخته می‌شود.",
    calories: 470, protein: 29, carbs: 56, fat: 14, sodium: 640,
    healthScore: 87, healthRatingLabel: "A - Excellent",
    servingSize: "1 plate (360g)", servingSizeFa: "۱ بشقاب (۳۶۰ گرم)",
    funFact: "The crispy toasted saffron rice layer at the bottom—socarrat—is the prized bite.",
    funFactFa: "لایه برشته ته‌دیگ زعفرانی پائیا به نام سوکارات محبوب‌ترین بخش آن است.",
    summary: "Lean coastal dish rich in omega-3 fatty acids, iodine, and antioxidant saffron.",
    summaryFa: "خوراک دریایی کم‌چرب و سرشار از امگا ۳، ید و زعفران آنتی‌اکسیدان.",
    priceToman: 1290000, priceUSD: 5.61,
    ingredientCosts: [{ name: "Shrimp & Mussels", amount: "160g", costToman: 890000, costUSD: 3.87 }, { name: "Bomba Rice & Saffron", amount: "200g", costToman: 400000, costUSD: 1.74 }],
    nutritionalHighlights: ["Lean seafood protein", "Rich in omega-3 & vitamin B12"], nutritionalWarnings: [],
    ingredientsList: ["Bomba Rice", "Shrimp", "Mussels", "Saffron", "Bell Pepper", "Peas", "Smoked Paprika"],
    ingredientsListFa: ["برنج بومبا", "میگو", "صدف", "زعفران", "فلفل دلمه‌ای", "نخودفرنگی", "پاپریکا دودی"]
  },
  {
    id: "nordic_salmon_quinoa",
    name: "Nordic Salmon & Quinoa Bowl",
    nameFa: "کاسه سالمون نروژی و کینوا",
    origin: "Norway",
    originFa: "نروژ",
    region: "Europe",
    regionFa: "اروپا",
    emoji: "🐟",
    description: "Seared Atlantic salmon fillet over fluffy quinoa, dill cucumber ribbons, avocado, and crisp lemon vinaigrette.",
    descriptionFa: "فیله سالمون برشته روی کینوا همراه با خیار و شوید تازه، آووکادو و سس لیمو.",
    culturalBackground: "Modern Scandinavian cuisine focusing on cold-water fatty fish and bright herbs.",
    culturalBackgroundFa: "آشپزی مدرن اسکاندیناوی با تمرکز بر ماهی‌های سردآبی و سبزیجات تازه.",
    calories: 515, protein: 36, carbs: 35, fat: 25, sodium: 320,
    healthScore: 96, healthRatingLabel: "A - Excellent",
    servingSize: "1 bowl (350g)", servingSizeFa: "۱ کاسه (۳۵۰ گرم)",
    funFact: "Just one 140g salmon fillet delivers over 2,000mg of EPA & DHA omega-3 fats.",
    funFactFa: "تنها ۱۴۰ گرم فیله سالمون بیش از ۲۰۰۰ میلی‌گرم امگا ۳ مفید دارد.",
    summary: "Top-tier anti-inflammatory plate packed with complete protein, omega-3s, and potassium.",
    summaryFa: "یکی از کامل‌ترین وعده‌ها با امگا ۳ بالا، پروتئین کامل و پتاسیم.",
    priceToman: 1380000, priceUSD: 6.00,
    ingredientCosts: [{ name: "Atlantic Salmon Fillet", amount: "140g", costToman: 980000, costUSD: 4.26 }, { name: "Quinoa & Avocado", amount: "210g", costToman: 400000, costUSD: 1.74 }],
    nutritionalHighlights: ["36g complete protein", "Very low sodium (320mg)", "Rich omega-3s"], nutritionalWarnings: [],
    ingredientsList: ["Salmon", "Quinoa", "Avocado", "Cucumber", "Fresh Dill", "Lemon", "Olive Oil"],
    ingredientsListFa: ["ماهی سالمون", "کینوا", "آووکادو", "خیار", "شوید تازه", "لیمو", "روغن زیتون"]
  },
  // --- Americas ---
  {
    id: "mexican_burrito_bowl",
    name: "Black Bean Burrito Bowl",
    nameFa: "کاسه بوریتو لوبیا سیاه مکزیکی",
    origin: "Mexico",
    originFa: "مکزیک",
    region: "Americas",
    regionFa: "آمریکا",
    emoji: "🌯",
    description: "Cilantro-lime rice loaded with seasoned black beans, grilled corn, salsa fresca, guacamole, and shredded lettuce.",
    descriptionFa: "برنج گشنیز و لیمو با لوبیا سیاه مزه‌دار، ذرت گریل‌شده، سالسای تازه، گواکاموله و کاهو.",
    culturalBackground: "A vibrant plant-forward Tex-Mex staple balancing spice, fiber, and healthy fats.",
    culturalBackgroundFa: "وعده گیاهی پرانرژی با تعادل عالی از فیبر، ادویه و چربی مفید آووکادو.",
    calories: 490, protein: 16, carbs: 66, fat: 18, sodium: 520,
    healthScore: 89, healthRatingLabel: "A - Excellent",
    servingSize: "1 bowl (390g)", servingSizeFa: "۱ کاسه (۳۹۰ گرم)",
    funFact: "Combining rice with black beans forms a complete amino-acid protein profile.",
    funFactFa: "ترکیب برنج و لوبیا سیاه یک پروتئین کامل گیاهی با همه اسیدهای آمینه می‌سازد.",
    summary: "High-fiber, dairy-free energy bowl rich in potassium and monounsaturated fats.",
    summaryFa: "کاسه پرفیبر و بدون لبنیات سرشار از پتاسیم و چربی‌های سالم آووکادو.",
    priceToman: 690000, priceUSD: 3.00,
    ingredientCosts: [{ name: "Avocado & Beans", amount: "190g", costToman: 420000, costUSD: 1.83 }, { name: "Rice, Corn & Salsa", amount: "200g", costToman: 270000, costUSD: 1.17 }],
    nutritionalHighlights: ["14g fiber", "Complete plant protein"], nutritionalWarnings: [],
    ingredientsList: ["Cilantro-Lime Rice", "Black Beans", "Avocado", "Grilled Corn", "Tomato Salsa", "Lettuce"],
    ingredientsListFa: ["برنج گشنیز و لیمو", "لوبیا سیاه", "آووکادو", "ذرت گریل", "سالسا", "کاهو"]
  },
  {
    id: "hawaiian_poke_bowl",
    name: "Ahi Tuna Poke Bowl",
    nameFa: "پوکه بول ماهی تن هاوایی",
    origin: "Hawaii, USA",
    originFa: "هاوایی، آمریکا",
    region: "Americas",
    regionFa: "آمریکا",
    emoji: "🍣",
    description: "Chilled sushi-grade ahi tuna tossed in sesame-tamari over warm rice with edamame, cucumber, mango, and toasted sesame.",
    descriptionFa: "ماهی تن تازه با سس کنجد و تاماری روی برنج گرم همراه با ادامامه، خیار، انبه و کنجد برشته.",
    culturalBackground: "Rooted in Native Hawaiian fishing traditions of slicing fresh catch with sea salt and seaweed.",
    culturalBackgroundFa: "برگرفته از سنت بومی هاوایی در سرو ماهی تازه کنار نمک دریایی و جلبک.",
    calories: 465, protein: 35, carbs: 50, fat: 13, sodium: 610,
    healthScore: 94, healthRatingLabel: "A - Excellent",
    servingSize: "1 bowl (360g)", servingSizeFa: "۱ کاسه (۳۶۰ گرم)",
    funFact: "In Hawaiian, ‘poke’ literally means ‘to slice or cut crosswise into pieces’.",
    funFactFa: "در زبان هاوایی «پوکه» به معنای برش زدن عرضی به قطعات کوچک است.",
    summary: "Ultra-lean high-protein bowl ideal for clean recovery and summer freshness.",
    summaryFa: "کاسه بسیار کم‌چرب و پرپروتئین مناسب تغذیه ورزشی و ریکاوری.",
    priceToman: 1250000, priceUSD: 5.43,
    ingredientCosts: [{ name: "Fresh Ahi Tuna", amount: "140g", costToman: 890000, costUSD: 3.87 }, { name: "Rice, Edamame & Mango", amount: "220g", costToman: 360000, costUSD: 1.57 }],
    nutritionalHighlights: ["35g lean protein", "Rich in selenium & B12"], nutritionalWarnings: ["Choose low-sodium tamari when possible"],
    ingredientsList: ["Ahi Tuna", "Sushi Rice", "Edamame", "Cucumber", "Mango", "Sesame Oil", "Tamari"],
    ingredientsListFa: ["ماهی تن تازه", "برنج سوشی", "ادامامه", "خیار", "انبه", "روغن کنجد", "تاماری"]
  },
  {
    id: "brazilian_acai_bowl",
    name: "Açai Berry Granola Bowl",
    nameFa: "کاسه آسای بری و گرانولا برزیل",
    origin: "Brazil",
    originFa: "برزیل",
    region: "Americas",
    regionFa: "آمریکا",
    emoji: "🫐",
    description: "Chilled blended Amazonian açai berries and banana topped with crunchy oat granola, chia seeds, and sliced strawberries.",
    descriptionFa: "پوره سرد آسای بری آمازون و موز همراه با گرانولای جو دوسر، دانه چیا و توت‌فرنگی تازه.",
    culturalBackground: "Born in Brazil’s Amazon basin and popularized by surf culture across Rio de Janeiro.",
    culturalBackgroundFa: "خاستگاه در حوضه آمازون برزیل و محبوب شده در فرهنگ ورزشی ریودوژانیرو.",
    calories: 385, protein: 9, carbs: 64, fat: 11, sodium: 45,
    healthScore: 86, healthRatingLabel: "A - Excellent",
    servingSize: "1 bowl (320g)", servingSizeFa: "۱ کاسه (۳۲۰ گرم)",
    funFact: "Unsweetened açai contains virtually zero sugar and extraordinarily high anthocyanins.",
    funFactFa: "آسای بری بدون شکر تقریباً قند ندارد و سرشار از آنتی‌اکسیدان آنتوسیانین است.",
    summary: "Energizing pre-workout breakfast bowl with ultra-low sodium and rich antioxidants.",
    summaryFa: "صبحانه انرژی‌بخش پیش از تمرین با سدیم بسیار پایین و آنتی‌اکسیدان فراوان.",
    priceToman: 720000, priceUSD: 3.13,
    ingredientCosts: [{ name: "Açai Puree & Banana", amount: "200g", costToman: 460000, costUSD: 2.00 }, { name: "Granola, Chia & Berries", amount: "120g", costToman: 260000, costUSD: 1.13 }],
    nutritionalHighlights: ["Ultra-low sodium (45mg)", "Rich polyphenols & fiber"], nutritionalWarnings: ["Watch added honey/syrup on granola"],
    ingredientsList: ["Açai Berry", "Banana", "Oat Granola", "Chia Seeds", "Strawberries"],
    ingredientsListFa: ["آسای بری", "موز", "گرانولای جو", "دانه چیا", "توت‌فرنگی"]
  },
  // --- Africa ---
  {
    id: "moroccan_chicken_tagine",
    name: "Moroccan Chicken Tagine",
    nameFa: "تاجین مرغ مراکشی با زیتون و لیمو",
    origin: "Morocco",
    originFa: "مراکش",
    region: "Africa",
    regionFa: "آفریقا",
    emoji: "🍲",
    description: "Slow-braised chicken with preserved lemon, green olives, saffron, cinnamon, and fluffy herbed couscous.",
    descriptionFa: "مرغ آرام‌پز شده با لیمو ترش پرورده، زیتون سبز، زعفران، دارچین و کوسکوس معطر.",
    culturalBackground: "Named after its conical earthenware pot that circulates aromatic steam during cooking.",
    culturalBackgroundFa: "نام خود را از ظرف سفالی مخروطی‌شکل می‌گیرد که بخار عطرآگین را درون غذا حفظ می‌کند.",
    calories: 445, protein: 34, carbs: 42, fat: 16, sodium: 560,
    healthScore: 90, healthRatingLabel: "A - Excellent",
    servingSize: "1 plate (360g)", servingSizeFa: "۱ بشقاب (۳۶۰ گرم)",
    funFact: "Preserved lemons ferment in salt and citrus juice for weeks to soften their floral peel.",
    funFactFa: "لیموی پرورده هفته‌ها در نمک و آبلیمو تخمیر می‌شود تا پوست آن عطری ملایم و بی‌نظیر بگیرد.",
    summary: "Fragrant lean poultry stew combining warming spices with balanced couscous carbs.",
    summaryFa: "خوراک معطر مرغ کم‌چرب همراه ادویه‌های گرم و کربوهیدرات متعادل.",
    priceToman: 840000, priceUSD: 3.65,
    ingredientCosts: [{ name: "Chicken & Olives", amount: "180g", costToman: 560000, costUSD: 2.43 }, { name: "Couscous & Spices", amount: "180g", costToman: 280000, costUSD: 1.22 }],
    nutritionalHighlights: ["34g protein", "Rich anti-inflammatory spices"], nutritionalWarnings: ["Moderate sodium from preserved lemon"],
    ingredientsList: ["Chicken", "Preserved Lemon", "Green Olives", "Saffron", "Cinnamon", "Couscous"],
    ingredientsListFa: ["مرغ", "لیموی پرورده", "زیتون سبز", "زعفران", "دارچین", "کوسکوس"]
  },
  {
    id: "jollof_rice_chicken",
    name: "Jollof Rice & Grilled Chicken",
    nameFa: "برنج جولوف نیجریه‌ای با مرغ گریل",
    origin: "Nigeria",
    originFa: "نیجریه",
    region: "Africa",
    regionFa: "آفریقا",
    emoji: "🍗",
    description: "Smoky long-grain rice cooked in pureed tomatoes, red bell peppers, scotch bonnet hint, and thyme alongside grilled chicken.",
    descriptionFa: "برنج دانه‌بلند پخته شده در پوره گوجه، فلفل دلمه‌ای قرمز، آویشن و مرغ گریل‌شده.",
    culturalBackground: "West Africa’s beloved celebration dish fueling spirited culinary pride across Nigeria and Ghana.",
    culturalBackgroundFa: "غذای جشنی محبوب غرب آفریقا که مایه افتخار آشپزی نیجریه و غنا است.",
    calories: 505, protein: 31, carbs: 61, fat: 15, sodium: 540,
    healthScore: 83, healthRatingLabel: "A - Excellent",
    servingSize: "1 plate (370g)", servingSizeFa: "۱ بشقاب (۳۷۰ گرم)",
    funFact: "Party Jollof gets its unmistakable aroma from lightly smoking the bottom pot layer.",
    funFactFa: "عطر دودی خاص جولوف مجلسی از برشته شدن ملایم کف قابلمه به دست می‌آید.",
    summary: "High-energy tomato-rich rice dish paired with clean grilled chicken protein.",
    summaryFa: "وعده پرانرژی با برنج گوجه‌ای سرشار از لیکوپن و مرغ گریل.",
    priceToman: 790000, priceUSD: 3.43,
    ingredientCosts: [{ name: "Grilled Chicken", amount: "150g", costToman: 490000, costUSD: 2.13 }, { name: "Tomato-Pepper Rice", amount: "220g", costToman: 300000, costUSD: 1.30 }],
    nutritionalHighlights: ["31g protein", "High vitamin C & lycopene"], nutritionalWarnings: [],
    ingredientsList: ["Long-Grain Rice", "Tomatoes", "Red Pepper", "Onion", "Thyme", "Grilled Chicken"],
    ingredientsListFa: ["برنج دانه‌بلند", "گوجه", "فلفل قرمز", "پیاز", "آویشن", "مرغ گریل"]
  },
  {
    id: "egyptian_ful_medames",
    name: "Ful Medames (Fava Beans)",
    nameFa: "فول مدامس مصری",
    origin: "Egypt",
    originFa: "مصر",
    region: "Africa",
    regionFa: "آفریقا",
    emoji: "🫘",
    description: "Slow-simmered crushed fava beans dressed with olive oil, lemon, garlic, cumin, and fresh diced tomatoes.",
    descriptionFa: "باقلای آرام‌پز شده با روغن زیتون، آبلیمو، سیر، زیره و گوجه‌فرنگی خردشده تازه.",
    culturalBackground: "Eaten in Egypt since Pharaonic times as the nation’s hearty everyday morning fuel.",
    culturalBackgroundFa: "از دوران فراعنه تا امروز، صبحانه اصلی و انرژی‌بخش مردم مصر بوده است.",
    calories: 320, protein: 17, carbs: 41, fat: 10, sodium: 380,
    healthScore: 95, healthRatingLabel: "A - Excellent",
    servingSize: "1 bowl (280g)", servingSizeFa: "۱ کاسه (۲۸۰ گرم)",
    funFact: "Fava beans are one of nature’s richest whole-food sources of folate and manganese.",
    funFactFa: "باقلا یکی از غنی‌ترین منابع طبیعی فولات و منگنز در رژیم غذایی است.",
    summary: "Affordable, high-fiber plant protein breakfast with lasting steady satiety.",
    summaryFa: "صبحانه گیاهی پرفیبر، اقتصادی و بسیار سیرکننده.",
    priceToman: 350000, priceUSD: 1.52,
    ingredientCosts: [{ name: "Slow-Cooked Fava Beans", amount: "200g", costToman: 210000, costUSD: 0.91 }, { name: "Olive Oil, Lemon & Tomato", amount: "80g", costToman: 140000, costUSD: 0.61 }],
    nutritionalHighlights: ["13g fiber", "Low sodium (380mg)", "100% plant-based"], nutritionalWarnings: [],
    ingredientsList: ["Fava Beans", "Olive Oil", "Lemon Juice", "Garlic", "Cumin", "Tomato", "Parsley"],
    ingredientsListFa: ["باقلا", "روغن زیتون", "آبلیمو", "سیر", "زیره", "گوجه فرنگی", "جعفری"]
  }
];

export function getLocalizedWorldFood(food: WorldFood, lang: "en" | "fa"): WorldFood {
  if (lang !== "fa") return food;
  return {
    ...food,
    name: food.nameFa || food.nativeName || food.name,
    origin: food.originFa || food.origin,
    description: food.descriptionFa || food.description,
    culturalBackground: food.culturalBackgroundFa || food.culturalBackground,
    servingSize: food.servingSizeFa || food.servingSize,
    funFact: food.funFactFa || food.funFact,
    summary: food.summaryFa || food.summary,
    ingredientCosts: food.ingredientCostsFa || food.ingredientCosts,
    nutritionalHighlights: food.nutritionalHighlightsFa || food.nutritionalHighlights,
    nutritionalWarnings: food.nutritionalWarningsFa || food.nutritionalWarnings,
    ingredientsList: food.ingredientsListFa || food.ingredientsList,
    healthRatingLabel: food.healthRatingLabel.replace("A - Excellent", "A - عالی")
      .replace("B - Good", "B - خوب")
      .replace("C - Moderate", "C - متوسط")
      .replace("D - Poor", "D - ضعیف")
  };
}
