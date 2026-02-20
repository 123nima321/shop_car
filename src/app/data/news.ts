export type NewsCategory = 'market' | 'prices' | 'premium' | 'reviews' | 'electric';

export interface NewsArticle {
  id: string;
  title: {
    ru: string;
    uz: string;
    en: string;
  };
  category: NewsCategory;
  image: string;
  preview: {
    ru: string;
    uz: string;
    en: string;
  };
  content: {
    ru: string;
    uz: string;
    en: string;
  };
  date: string;
  readTime: number; // minutes
  author: string;
  views: number;
}

export const mockNews: NewsArticle[] = [
  {
    id: 'n1',
    title: {
      ru: 'Рынок автомобилей в Узбекистане показал рост на 15% в этом году',
      uz: 'O\'zbekistonda avtomobil bozori bu yil 15% o\'sdi',
      en: 'Uzbekistan automotive market grew 15% this year'
    },
    category: 'market',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    preview: {
      ru: 'По данным аналитиков, в 2024 году автомобильный рынок Узбекистана продемонстрировал значительный рост продаж.',
      uz: 'Tahlilchilar ma\'lumotlariga ko\'ra, 2024 yilda O\'zbekiston avtomobil bozorida sotuvlar sezilarli o\'sdi.',
      en: 'According to analysts, the Uzbekistan automotive market showed significant sales growth in 2024.'
    },
    content: {
      ru: 'Автомобильный рынок Узбекистана в 2024 году показал рекордные результаты. По данным экспертов, общий объем продаж вырос на 15% по сравнению с предыдущим годом. Особенно популярными стали кроссоверы и SUV, доля которых в общем объеме составила 42%. Аналитики связывают рост с улучшением экономической ситуации и появлением новых моделей от ведущих производителей.',
      uz: '2024 yilda O\'zbekiston avtomobil bozori rekord natijalarni ko\'rsatdi. Ekspertlar ma\'lumotlariga ko\'ra, umumiy sotuvlar hajmi o\'tgan yilga nisbatan 15% oshdi. Ayniqsa krossoverlar va SUVlar mashhur bo\'ldi, ularning ulushi umumiy hajmda 42% ni tashkil etdi. Tahlilchilar o\'sishni iqtisodiy vaziyatning yaxshilanishi va yetakchi ishlab chiqaruvchilarning yangi modellari bilan bog\'laydilar.',
      en: 'The Uzbekistan automotive market showed record results in 2024. According to experts, total sales increased by 15% compared to the previous year. Crossovers and SUVs became especially popular, accounting for 42% of total volume. Analysts attribute the growth to improved economic conditions and the introduction of new models from leading manufacturers.'
    },
    date: '2024-02-08',
    readTime: 5,
    author: 'Алексей Иванов',
    views: 2456
  },
  {
    id: 'n2',
    title: {
      ru: 'Снижение цен на популярные модели седанов',
      uz: 'Mashhur sedan modellarining narxlari pasaydi',
      en: 'Price reduction on popular sedan models'
    },
    category: 'prices',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    preview: {
      ru: 'Официальные дилеры объявили о снижении цен на несколько популярных моделей седанов бизнес-класса.',
      uz: 'Rasmiy dilerlar biznes-klass sedanlarning bir nechta mashhur modellarida narx pasayishini e\'lon qildilar.',
      en: 'Official dealers announced price reductions on several popular business-class sedan models.'
    },
    content: {
      ru: 'Крупные автомобильные дилеры в Узбекистане объявили о масштабном снижении цен на популярные модели седанов. Toyota Camry стала дешевле на 5%, Mercedes-Benz E-Class – на 7%, а BMW 5 Series – на 6%. Эксперты связывают это с повышением конкуренции на рынке и желанием производителей увеличить свою долю продаж перед началом нового модельного года.',
      uz: 'O\'zbekistondagi yirik avtomobil dilerlari mashhur sedan modellarida keng ko\'lamli narx pasayishini e\'lon qildilar. Toyota Camry 5% arzonlashdi, Mercedes-Benz E-Class – 7%, BMW 5 Series esa – 6%. Ekspertlar buni bozordagi raqobatning kuchayishi va ishlab chiqaruvchilarning yangi model yili boshlanishidan oldin sotuvlar ulushini oshirish istagi bilan bog\'laydilar.',
      en: 'Major car dealers in Uzbekistan announced significant price reductions on popular sedan models. Toyota Camry became 5% cheaper, Mercedes-Benz E-Class – 7%, and BMW 5 Series – 6%. Experts attribute this to increased market competition and manufacturers\' desire to increase their sales share before the start of the new model year.'
    },
    date: '2024-02-07',
    readTime: 4,
    author: 'Мария Петрова',
    views: 3821
  },
  {
    id: 'n3',
    title: {
      ru: 'Новый Porsche 911 Turbo S: обзор суперкара',
      uz: 'Yangi Porsche 911 Turbo S: superkar sharhi',
      en: 'New Porsche 911 Turbo S: supercar review'
    },
    category: 'premium',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    preview: {
      ru: 'Детальный обзор нового Porsche 911 Turbo S - легенды автомобильной индустрии.',
      uz: 'Avtomobil sanoati afsonasi yangi Porsche 911 Turbo S ning batafsil sharhi.',
      en: 'Detailed review of the new Porsche 911 Turbo S - a legend of the automotive industry.'
    },
    content: {
      ru: 'Новый Porsche 911 Turbo S представляет собой вершину инженерной мысли немецкого производителя. Двигатель мощностью 650 л.с. разгоняет автомобиль до 100 км/ч всего за 2.7 секунды. Полный привод и адаптивная подвеска обеспечивают невероятную управляемость. Салон отделан премиальными материалами, а технологическое оснащение включает все самые современные системы безопасности и комфорта.',
      uz: 'Yangi Porsche 911 Turbo S nemis ishlab chiqaruvchisining muhandislik fikri cho\'qqisidir. 650 ot kuchiga ega dvigatel avtomobilni 100 km/soatgacha atigi 2.7 soniyada tezlashtiradi. To\'liq privod va moslashuvchan osma ajoyib boshqarilishni ta\'minlaydi. Salon premium materiallar bilan bezatilgan, texnologik jihozlar esa barcha zamonaviy xavfsizlik va qulaylik tizimlarini o\'z ichiga oladi.',
      en: 'The new Porsche 911 Turbo S represents the pinnacle of German engineering. A 650 hp engine accelerates the car to 100 km/h in just 2.7 seconds. All-wheel drive and adaptive suspension provide incredible handling. The interior is finished with premium materials, and technological equipment includes all the latest safety and comfort systems.'
    },
    date: '2024-02-06',
    readTime: 8,
    author: 'Дмитрий Соколов',
    views: 5234
  },
  {
    id: 'n4',
    title: {
      ru: 'Tesla Model 3 обновленной версии скоро в Узбекистане',
      uz: 'Yangilangan Tesla Model 3 tez orada O\'zbekistonda',
      en: 'Updated Tesla Model 3 coming soon to Uzbekistan'
    },
    category: 'electric',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    preview: {
      ru: 'Официальный дилер Tesla объявил о начале приема заказов на обновленную Tesla Model 3.',
      uz: 'Tesla rasmiy dileri yangilangan Tesla Model 3 uchun buyurtmalarni qabul qilishni boshlashini e\'lon qildi.',
      en: 'Official Tesla dealer announced the start of orders for the updated Tesla Model 3.'
    },
    content: {
      ru: 'Долгожданная обновленная версия Tesla Model 3 скоро появится в автосалонах Узбекистана. Новая модель получила увеличенный запас хода до 560 км, обновленный интерьер с премиальными материалами и улучшенную систему автопилота. Цена стартует от $42,000. Первые поставки ожидаются в марте 2024 года.',
      uz: 'Uzoq kutilgan yangilangan Tesla Model 3 versiyasi tez orada O\'zbekiston avtosalonlarida paydo bo\'ladi. Yangi model 560 km gacha oshirilgan yo\'l olish qobiliyatini, premium materiallar bilan yangilangan interyerni va yaxshilangan avtopiлот tizimini oldi. Narx $42,000 dan boshlanadi. Birinchi etkazib berishlar 2024 yil mart oyida kutilmoqda.',
      en: 'The long-awaited updated version of the Tesla Model 3 will soon appear in Uzbekistan showrooms. The new model features an increased range of up to 560 km, updated interior with premium materials, and improved autopilot system. Prices start from $42,000. First deliveries are expected in March 2024.'
    },
    date: '2024-02-05',
    readTime: 6,
    author: 'Елена Смирнова',
    views: 4521
  },
  {
    id: 'n5',
    title: {
      ru: 'Тест-драйв Toyota Camry 2024: что нового?',
      uz: 'Toyota Camry 2024 test-drayvi: nima yangi?',
      en: 'Toyota Camry 2024 test drive: what\'s new?'
    },
    category: 'reviews',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    preview: {
      ru: 'Подробный тест-драйв обновленной Toyota Camry и сравнение с предыдущей версией.',
      uz: 'Yangilangan Toyota Camry ning batafsil test-drayvi va oldingi versiya bilan taqqoslash.',
      en: 'Detailed test drive of the updated Toyota Camry and comparison with the previous version.'
    },
    content: {
      ru: 'Обновленная Toyota Camry 2024 получила множество улучшений. Новый 2.5-литровый гибридный двигатель обеспечивает мощность 245 л.с. при расходе всего 4.5 л/100км. Интерьер стал более премиальным с улучшенной шумоизоляцией. Система безопасности Toyota Safety Sense теперь в расширенной комплектации. Цена осталась конкурентной - от $32,000.',
      uz: 'Yangilangan Toyota Camry 2024 ko\'plab yaxshilanishlarni oldi. Yangi 2.5 litrli gibrid dvigatel 100 km uchun atigi 4.5 litr sarfida 245 ot kuchi beradi. Interer yaxshilangan shovqin izolyatsiyasi bilan yanada premium bo\'ldi. Toyota Safety Sense xavfsizlik tizimi endi kengaytirilgan to\'plamda. Narx raqobatbardosh bo\'lib qoldi - $32,000 dan.',
      en: 'The updated Toyota Camry 2024 received numerous improvements. The new 2.5-liter hybrid engine provides 245 hp with fuel consumption of only 4.5 l/100km. The interior has become more premium with improved sound insulation. Toyota Safety Sense safety system is now in extended configuration. The price remained competitive - from $32,000.'
    },
    date: '2024-02-04',
    readTime: 7,
    author: 'Игорь Волков',
    views: 3156
  },
  {
    id: 'n6',
    title: {
      ru: 'Прогноз цен на автомобили в 2024 году',
      uz: '2024 yilda avtomobil narxlari prognozi',
      en: 'Car price forecast for 2024'
    },
    category: 'prices',
    image: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1200',
    preview: {
      ru: 'Аналитики прогнозируют стабилизацию цен на автомобильном рынке во второй половине 2024 года.',
      uz: 'Tahlilchilar 2024 yilning ikkinchi yarmida avtomobil bozorida narxlarning barqarorlashuvini bashorat qilmoqdalar.',
      en: 'Analysts predict price stabilization in the automotive market in the second half of 2024.'
    },
    content: {
      ru: 'По мнению экспертов автомобильного рынка, цены на новые автомобили стабилизируются во второй половине 2024 года. Ожидается небольшое снижение цен на электромобили благодаря развитию производства аккумуляторов. Премиум сегмент может подорожать на 3-5% из-за роста стоимости технологий. Массовый сегмент останется стабильным.',
      uz: 'Avtomobil bozori ekspertlarining fikricha, yangi avtomobillar narxlari 2024 yilning ikkinchi yarmida barqarorlashadi. Akkumulyator ishlab chiqarishning rivojlanishi tufayli elektromobillarda ozgina narx pasayishi kutilmoqda. Premium segment texnologiyalar narxining o\'sishi tufayli 3-5% qimmatroq bo\'lishi mumkin. Ommaviy segment barqaror qoladi.',
      en: 'According to automotive market experts, new car prices will stabilize in the second half of 2024. A slight decrease in electric vehicle prices is expected due to battery production development. The premium segment may increase by 3-5% due to rising technology costs. The mass segment will remain stable.'
    },
    date: '2024-02-03',
    readTime: 5,
    author: 'Андрей Морозов',
    views: 2890
  },
];
