import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'ru' | 'uz' | 'en';

interface Translations {
  [key: string]: {
    ru: string;
    uz: string;
    en: string;
  };
}

const translations: Translations = {
  // Header & Navigation
  'nav.home': { ru: 'Главная', uz: 'Bosh sahifa', en: 'Home' },
  'nav.catalog': { ru: 'Каталог', uz: 'Katalog', en: 'Catalog' },
  'nav.favorites': { ru: 'Избранное', uz: 'Tanlanganlar', en: 'Favorites' },
  'nav.comparison': { ru: 'Сравнение', uz: 'Taqqoslash', en: 'Comparison' },
  'nav.about': { ru: 'О нас', uz: 'Biz haqimizda', en: 'About Us' },
  'nav.contact': { ru: 'Контакты', uz: 'Aloqa', en: 'Contact' },
  'nav.profile': { ru: 'Профиль', uz: 'Profil', en: 'Profile' },
  'nav.login': { ru: 'Войти', uz: 'Kirish', en: 'Login' },
  'nav.logout': { ru: 'Выйти', uz: 'Chiqish', en: 'Logout' },
  
  // Category Navigation
  'category.cars': { ru: 'Машины', uz: 'Avtomobillar', en: 'Cars' },
  'category.dealers': { ru: 'Официальные дилеры', uz: 'Rasmiy dilerlar', en: 'Official Dealers' },
  'category.parts': { ru: 'Автозапчасти и товары', uz: 'Ehtiyot qismlar va tovarlar', en: 'Parts & Goods' },
  'category.special': { ru: 'Спецтехника', uz: 'Maxsus texnika', en: 'Special Equipment' },
  'category.services': { ru: 'Ремонт и услуги', uz: 'Ta\'mirlash va xizmatlar', en: 'Repair & Services' },
  'category.news': { ru: 'Новости', uz: 'Yangiliklar', en: 'News' },
  
  // Home Page
  'home.hero.title': { ru: 'Найдите автомобиль своей мечты', uz: 'Orzuingizdagi avtomobilni toping', en: 'Find Your Dream Car' },
  'home.hero.subtitle': { ru: 'Более 10,000 новых и подержанных автомобилей на продажу', uz: "10,000 dan ortiq yangi va ishlatilgan avtomobillar sotuvda", en: 'Over 10,000 new and used cars for sale' },
  'home.featured': { ru: 'Рекомендуемые автомобили', uz: 'Tavsiya etilgan avtomobillar', en: 'Featured Cars' },
  'home.new': { ru: 'Новые поступления', uz: 'Yangi kelganlar', en: 'New Arrivals' },
  'home.popular': { ru: 'Популярные', uz: 'Mashhur', en: 'Popular' },
  'home.feature1.title': { ru: 'Большой выбор', uz: 'Katta tanlov', en: 'Wide Selection' },
  'home.feature1.desc': { ru: 'Более 10,000 автомобилей различных марок и моделей', uz: "10,000 dan ortiq turli xil marka va modellar", en: 'Over 10,000 cars of various brands and models' },
  'home.feature2.title': { ru: 'Проверенные продавцы', uz: 'Tekshirilgan sotuvchilar', en: 'Verified Sellers' },
  'home.feature2.desc': { ru: 'Все автомобили проверены и имеют полную документацию', uz: "Barcha avtomobillar tekshirilgan va to'liq hujjatlarga ega", en: 'All cars are verified and have complete documentation' },
  'home.feature3.title': { ru: 'Лучшие цены', uz: 'Eng yaxshi narxlar', en: 'Best Prices' },
  'home.feature3.desc': { ru: 'Конкурентные цены и прозрачные условия продажи', uz: "Raqobatbardosh narxlar va shaffof sotish shartlari", en: 'Competitive prices and transparent sales terms' },
  
  // Search & Filters
  'search.placeholder': { ru: 'Поиск по марке, модели...', uz: 'Marka, model bo\'yicha qidirish...', en: 'Search by brand, model...' },
  'filters.title': { ru: 'Фильтры', uz: 'Filtrlar', en: 'Filters' },
  'filters.clear': { ru: 'Сбросить', uz: 'Tozalash', en: 'Clear' },
  'filters.apply': { ru: 'Применить', uz: 'Qo\'llash', en: 'Apply' },
  'filters.brand': { ru: 'Марка', uz: 'Marka', en: 'Brand' },
  'filters.bodyType': { ru: 'Тип кузова', uz: 'Kuzov turi', en: 'Body Type' },
  'filters.fuelType': { ru: 'Тип топлива', uz: 'Yoqilg\'i turi', en: 'Fuel Type' },
  'filters.transmission': { ru: 'Коробка передач', uz: 'Uzatmalar qutisi', en: 'Transmission' },
  'filters.condition': { ru: 'Состояние', uz: 'Holat', en: 'Condition' },
  'filters.price': { ru: 'Цена', uz: 'Narx', en: 'Price' },
  'filters.year': { ru: 'Год', uz: 'Yil', en: 'Year' },
  'filters.mileage': { ru: 'Пробег', uz: 'Yurgan masofasi', en: 'Mileage' },
  'filters.horsepower': { ru: 'Мощность', uz: 'Quvvat', en: 'Horsepower' },
  'filters.allBrands': { ru: 'Все марки', uz: 'Barcha markalar', en: 'All Brands' },
  'filters.allTypes': { ru: 'Все типы', uz: 'Barcha turlar', en: 'All Types' },
  'filters.allConditions': { ru: 'Все состояния', uz: 'Barcha holatlar', en: 'All Conditions' },
  
  // Sort
  'sort.title': { ru: 'Сортировка', uz: 'Saralash', en: 'Sort' },
  'sort.priceAsc': { ru: 'Цена: по возрастанию', uz: 'Narx: arzon-qimmat', en: 'Price: Low to High' },
  'sort.priceDesc': { ru: 'Цена: по убыванию', uz: 'Narx: qimmat-arzon', en: 'Price: High to Low' },
  'sort.yearDesc': { ru: 'Год: новые первые', uz: 'Yil: yangi birinchi', en: 'Year: Newest First' },
  'sort.yearAsc': { ru: 'Год: старые первые', uz: 'Yil: eski birinchi', en: 'Year: Oldest First' },
  'sort.mileageAsc': { ru: 'Пробег: по возрастанию', uz: 'Masofa: kamdan-ko\'pga', en: 'Mileage: Low to High' },
  'sort.mileageDesc': { ru: 'Пробег: по убыванию', uz: 'Masofa: ko\'pdan-kamga', en: 'Mileage: High to Low' },
  'sort.popular': { ru: 'Популярные', uz: 'Mashhur', en: 'Popular' },
  
  // Car Details
  'car.year': { ru: 'Год', uz: 'Yil', en: 'Year' },
  'car.price': { ru: 'Цена', uz: 'Narx', en: 'Price' },
  'car.bodyType': { ru: 'Тип кузова', uz: 'Kuzov turi', en: 'Body Type' },
  'car.fuelType': { ru: 'Тип топлива', uz: 'Yoqilg\'i turi', en: 'Fuel Type' },
  'car.engine': { ru: 'Двигатель', uz: 'Dvigatel', en: 'Engine' },
  'car.horsepower': { ru: 'Мощность', uz: 'Quvvat', en: 'Horsepower' },
  'car.transmission': { ru: 'Коробка передач', uz: 'Uzatmalar qutisi', en: 'Transmission' },
  'car.drivetrain': { ru: 'Привод', uz: 'Privod', en: 'Drivetrain' },
  'car.mileage': { ru: 'Пробег', uz: 'Yurgan', en: 'Mileage' },
  'car.color': { ru: 'Цвет', uz: 'Rang', en: 'Color' },
  'car.fuelConsumption': { ru: 'Расход топлива', uz: 'Yoqilg\'i sarfi', en: 'Fuel Consumption' },
  'car.description': { ru: 'Описание', uz: 'Tavsif', en: 'Description' },
  'car.specifications': { ru: 'Характеристики', uz: 'Xususiyatlar', en: 'Specifications' },
  'car.seller': { ru: 'Продавец', uz: 'Sotuvchi', en: 'Seller' },
  'car.location': { ru: 'Местоположение', uz: 'Joylashuv', en: 'Location' },
  'car.contactSeller': { ru: 'Связаться с продавцом', uz: 'Sotuvchi bilan bog\'lanish', en: 'Contact Seller' },
  'car.top': { ru: 'ТОП', uz: 'TOP', en: 'TOP' },
  'car.new': { ru: 'Новый', uz: 'Yangi', en: 'New' },
  'car.used': { ru: 'Б/У', uz: 'Ishlatilgan', en: 'Used' },
  'car.relatedCars': { ru: 'Похожие автомобили', uz: 'O\'xshash avtomobillar', en: 'Similar Cars' },
  
  // Body Types
  'bodyType.sedan': { ru: 'Седан', uz: 'Sedan', en: 'Sedan' },
  'bodyType.suv': { ru: 'Внедорожник', uz: 'Qishloq avtomobili', en: 'SUV' },
  'bodyType.hatchback': { ru: 'Хэтчбек', uz: 'Xetchbek', en: 'Hatchback' },
  'bodyType.coupe': { ru: 'Купе', uz: 'Kupe', en: 'Coupe' },
  'bodyType.pickup': { ru: 'Пикап', uz: 'Pikap', en: 'Pickup' },
  'bodyType.wagon': { ru: 'Универсал', uz: 'Universal', en: 'Wagon' },
  'bodyType.minivan': { ru: 'Минивэн', uz: 'Miniven', en: 'Minivan' },
  'bodyType.convertible': { ru: 'Кабриолет', uz: 'Kabriolet', en: 'Convertible' },
  
  // Fuel Types
  'fuelType.gasoline': { ru: 'Бензин', uz: 'Benzin', en: 'Gasoline' },
  'fuelType.diesel': { ru: 'Дизель', uz: 'Dizel', en: 'Diesel' },
  'fuelType.hybrid': { ru: 'Гибрид', uz: 'Gibrid', en: 'Hybrid' },
  'fuelType.electric': { ru: 'Электро', uz: 'Elektr', en: 'Electric' },
  
  // Transmission
  'transmission.manual': { ru: 'Механика', uz: 'Mexanika', en: 'Manual' },
  'transmission.automatic': { ru: 'Автомат', uz: 'Avtomat', en: 'Automatic' },
  'transmission.cvt': { ru: 'Вариатор', uz: 'Variator', en: 'CVT' },
  'transmission.dct': { ru: 'Робот', uz: 'Robot', en: 'DCT' },
  
  // Drivetrain
  'drivetrain.fwd': { ru: 'Передний', uz: 'Oldingi', en: 'FWD' },
  'drivetrain.rwd': { ru: 'Задний', uz: 'Orqa', en: 'RWD' },
  'drivetrain.awd': { ru: 'Полный', uz: 'To\'liq', en: 'AWD' },
  'drivetrain.4wd': { ru: '4WD', uz: '4WD', en: '4WD' },
  
  // Conditions
  'condition.new': { ru: 'Новый', uz: 'Yangi', en: 'New' },
  'condition.used': { ru: 'Б/У', uz: 'Ishlatilgan', en: 'Used' },
  
  // Actions
  'action.addToFavorites': { ru: 'В избранное', uz: 'Tanlanganlar', en: 'Add to Favorites' },
  'action.removeFromFavorites': { ru: 'Удалить из избранного', uz: 'Tanlangandan o\'chirish', en: 'Remove from Favorites' },
  'action.addToComparison': { ru: 'Добавить к сравнению', uz: 'Taqqoslashga qo\'shish', en: 'Add to Comparison' },
  'action.removeFromComparison': { ru: 'Убрать из сравнения', uz: 'Taqqoslashdan o\'chirish', en: 'Remove from Comparison' },
  'action.viewDetails': { ru: 'Подробнее', uz: 'Batafsil', en: 'View Details' },
  'action.backToCatalog': { ru: 'Вернуться к каталогу', uz: 'Katalogga qaytish', en: 'Back to Catalog' },
  'action.viewAll': { ru: 'Смотреть все', uz: 'Barchasini ko\'rish', en: 'View All' },
  
  // Pages
  'page.favorites.title': { ru: 'Избранное', uz: 'Tanlanganlar', en: 'Favorites' },
  'page.favorites.empty': { ru: 'У вас пока нет избранных автомобилей', uz: 'Sizda hali tanlangan avtomobillar yo\'q', en: 'You have no favorite cars yet' },
  'page.favorites.emptyDesc': { ru: 'Добавляйте понравившиеся автомобили в избранное, чтобы не потерять их', uz: 'Yoqqan avtomobillarni yo\'qotmaslik uchun tanlanganlar ro\'yxatiga qo\'shing', en: 'Add your favorite cars to favorites to not lose them' },
  'page.comparison.title': { ru: 'Сравнение автомобилей', uz: 'Avtomobillarni taqqoslash', en: 'Car Comparison' },
  'page.comparison.empty': { ru: 'Добавьте автомобили для сравнения', uz: 'Taqqoslash uchun avtomobillar qo\'shing', en: 'Add cars to compare' },
  'page.comparison.emptyDesc': { ru: 'Вы можете сравнить до 4 автомобилей одновременно', uz: 'Bir vaqtning o\'zida 4 ta avtomobilni taqqoslashingiz mumkin', en: 'You can compare up to 4 cars at once' },
  'page.comparison.clearAll': { ru: 'Очистить всё', uz: 'Hammasini tozalash', en: 'Clear All' },
  'page.comparison.remove': { ru: 'Убрать', uz: 'O\'chirish', en: 'Remove' },
  'page.profile.title': { ru: 'Мой профиль', uz: 'Mening profilim', en: 'My Profile' },
  'page.profile.history': { ru: 'История просмотров', uz: 'Ko\'rish tarixi', en: 'Viewing History' },
  'page.profile.welcome': { ru: 'Добро пожаловать', uz: 'Xush kelibsiz', en: 'Welcome' },
  'page.profile.personalInfo': { ru: 'Личная информация', uz: 'Shaxsiy ma\'lumotlar', en: 'Personal Information' },
  'page.profile.noHistory': { ru: 'История просмотрв пуста', uz: 'Ko\'rish tarixi bo\'sh', en: 'Viewing history is empty' },
  'page.about.title': { ru: 'О нас', uz: 'Biz haqimizda', en: 'About Us' },
  'page.about.subtitle': { ru: 'CarMarket - это современная платформа для покупки и продажи автомобилей в Узбекистане. Мы создали самый удобный и безопасный способ найти автомобиль вашей мечты.', uz: 'CarMarket - O\'zbekistonda avtomobillarni sotib olish va sotish uchun zamonaviy platforma. Biz orzuingizdagi avtomobilni topishning eng qulay va xavfsiz usulini yaratdik.', en: 'CarMarket is a modern platform for buying and selling cars in Uzbekistan. We have created the most convenient and safe way to find your dream car.' },
  'page.about.whyUs': { ru: 'Почему выбирают нас', uz: 'Nima uchun bizni tanlashadi', en: 'Why Choose Us' },
  'page.about.mission': { ru: 'Наша миссия', uz: 'Bizning missiyamiz', en: 'Our Mission' },
  'page.about.missionText': { ru: 'Мы стремимся сделать процесс покупки и продажи автомобилей максимально простым, безопасным и удобным для всех участников рынка.', uz: 'Biz avtomobillarni sotib olish va sotish jarayonini bozorning barcha ishtirokchilari uchun iloji boricha sodda, xavfsiz va qulay qilishga intilamiz.', en: 'We strive to make the process of buying and selling cars as simple, safe and convenient as possible for all market participants.' },
  'page.about.goal': { ru: 'Наша цель - стать №1 платформой для автомобильного рынка в Узбекистане, предоставляя лучший сервис и инновационные решения для наших пользователей.', uz: 'Bizning maqsadimiz - foydalanuvchilarimiz uchun eng yaxshi xizmat va innovatsion yechimlarni taqdim etib, O\'zbekistondagi avtomobil bozori uchun №1 platforma bo\'lish.', en: 'Our goal is to become the #1 platform for the automotive market in Uzbekistan by providing the best service and innovative solutions for our users.' },
  'page.about.team': { ru: 'Наша команда', uz: 'Bizning jamoamiz', en: 'Our Team' },
  'page.about.teamText': { ru: 'CarMarket создан командой профессионалов с многолетним опытом в автомобильной индустрии и IT-технологиях. Мы постоянно работаем над улучшением платформы и внедрением новых функций для комфорта наших пользователей.', uz: 'CarMarket avtomobil sanoati va IT texnologiyalarida ko\'p yillik tajribaga ega professionallar jamoasi tomonidan yaratilgan. Biz foydalanuvchilarimizning qulayligi uchun doimiy ravishda platformani yaxshilash va yangi funksiyalarni joriy qilish ustida ishlaymiz.', en: 'CarMarket is created by a team of professionals with many years of experience in the automotive industry and IT technologies. We are constantly working to improve the platform and implement new features for the comfort of our users.' },
  'page.about.feature4.title': { ru: 'Профессиональная поддержка', uz: 'Professional yordam', en: 'Professional Support' },
  'page.about.feature4.desc': { ru: 'Наша команда экспертов всегда готова помочь вам с выбором и оформлением автомбиля.', uz: 'Mutaxassislar jamoamiz sizga avtomobil tanlash va rasmiylashtirish bilan yordam berishga doim tayyor.', en: 'Our team of experts is always ready to help you with choosing and registering a car.' },
  'page.about.feature5.title': { ru: 'Удобный поиск', uz: 'Qulay qidiruv', en: 'Convenient Search' },
  'page.about.feature5.desc': { ru: 'Продвинутая система фильтров и поиска поможет быстро найти идеальный автомобиль.', uz: 'Ilg\'or filtrlar va qidiruv tizimi ideal avtomobilni tezda topishga yordam beradi.', en: 'Advanced filter and search system will help you quickly find the perfect car.' },
  'page.about.feature6.title': { ru: 'Персонализация', uz: 'Shaxsiylashtirish', en: 'Personalization' },
  'page.about.feature6.desc': { ru: 'Сохраняйте избранное, сравнивайте автомобили и получайте персональные рекомендации.', uz: 'Tanlanganlarni saqlang, avtomobillarni taqqoslang va shaxsiy tavsiyalar oling.', en: 'Save favorites, compare cars and get personal recommendations.' },
  'page.about.stat1': { ru: 'Автомобилей', uz: 'Avtomobillar', en: 'Cars' },
  'page.about.stat2': { ru: 'Довольных клиентов', uz: 'Mamnun mijozlar', en: 'Happy Clients' },
  'page.about.stat3': { ru: 'Автосалонов-партнеров', uz: 'Hamkor avtosalonlar', en: 'Partner Dealerships' },
  'page.about.stat4': { ru: 'Поддержка', uz: 'Yordam', en: 'Support' },
  'page.contact.title': { ru: 'Контакты', uz: 'Aloqa', en: 'Contact' },
  'page.contact.subtitle': { ru: 'Свяжитесь с нами любым удобным способом', uz: 'Biz bilan qulay usulda bog\'laning', en: 'Contact us in any convenient way' },
  'page.contact.info': { ru: 'Контактная информация', uz: 'Aloqa ma\'lumotlari', en: 'Contact Information' },
  'page.contact.sendMessage': { ru: 'Отправить сообщение', uz: 'Xabar yuborish', en: 'Send Message' },
  'page.contact.workingHours': { ru: 'Режим работы', uz: 'Ish vaqti', en: 'Working Hours' },
  'page.contact.monday': { ru: 'Понедельник - Пятница: 9:00 - 19:00', uz: 'Dushanba - Juma: 9:00 - 19:00', en: 'Monday - Friday: 9:00 - 19:00' },
  'page.contact.saturday': { ru: 'Суббота: 10:00 - 17:00', uz: 'Shanba: 10:00 - 17:00', en: 'Saturday: 10:00 - 17:00' },
  'page.contact.sunday': { ru: 'Воскресенье: Выходной', uz: 'Yakshanba: Dam olish kuni', en: 'Sunday: Closed' },
  'page.contact.thankYou': { ru: 'Спасибо за ваше сообщение!', uz: 'Xabaringiz uchun rahmat!', en: 'Thank you for your message!' },
  'page.contact.willContact': { ru: 'Мы свяжемся с вами в ближайшее время', uz: 'Biz siz bilan tez orada bog\'lanamiz', en: 'We will contact you soon' },
  'page.catalog.title': { ru: 'Каталог автомобилей', uz: 'Avtomobillar katalogi', en: 'Car Catalog' },
  'page.catalog.found': { ru: 'Найдено', uz: 'Topildi', en: 'Found' },
  'page.catalog.noCars': { ru: 'Автомобили не найдены', uz: 'Avtomobillar topilmadi', en: 'No cars found' },
  'page.catalog.tryFilters': { ru: 'Попробуйте изменить параметры фильтрации', uz: 'Filtr parametrlarini o\'zgartirishga harakat qiling', en: 'Try changing the filter parameters' },
  
  // Footer
  'footer.rights': { ru: 'Все права защищены', uz: 'Barcha huquqlar himoyalangan', en: 'All rights reserved' },
  'footer.description': { ru: 'Лучший маркетплейс для покупки и продажи автомобилей', uz: 'Avtomobillarni sotib olish va sotish uchun eng yaxshi bozor', en: 'Best marketplace for buying and selling cars' },
  'footer.quickLinks': { ru: 'Быстрые ссылки', uz: 'Tezkor havolalar', en: 'Quick Links' },
  'footer.company': { ru: 'Компания', uz: 'Kompaniya', en: 'Company' },
  'footer.support': { ru: 'Поддержка', uz: 'Yordam', en: 'Support' },
  
  // Forms
  'form.name': { ru: 'Имя', uz: 'Ism', en: 'Name' },
  'form.email': { ru: 'Email', uz: 'Email', en: 'Email' },
  'form.phone': { ru: 'Телефон', uz: 'Telefon', en: 'Phone' },
  'form.message': { ru: 'Сообщение', uz: 'Xabar', en: 'Message' },
  'form.send': { ru: 'Отправить', uz: 'Yuborish', en: 'Send' },
  'form.password': { ru: 'Пароль', uz: 'Parol', en: 'Password' },
  'form.register': { ru: 'Регистрация', uz: 'Ro\'yxatdan o\'tish', en: 'Register' },
  'form.submit': { ru: 'Отправить', uz: 'Yuborish', en: 'Submit' },
  'form.switchToLogin': { ru: 'Уже есть аккаунт? Войти', uz: 'Akkauntingiz bormi? Kirish', en: 'Already have an account? Login' },
  'form.switchToRegister': { ru: 'Нет аккаунта? Зарегистрироваться', uz: 'Akkauntingiz yo\'qmi? Ro\'yxatdan o\'tish', en: 'Don\'t have an account? Register' },
  
  // Misc
  'misc.results': { ru: 'результатов', uz: 'natijalar', en: 'results' },
  'misc.km': { ru: 'км', uz: 'km', en: 'km' },
  'misc.hp': { ru: 'л.с.', uz: 'o.k.', en: 'hp' },
  'misc.liter': { ru: 'л', uz: 'l', en: 'L' },
  'misc.loading': { ru: 'Загрузка...', uz: 'Yuklanmoqda...', en: 'Loading...' },
  'misc.browseCatalog': { ru: 'Перейти в каталог', uz: 'Katalogga o\'tish', en: 'Browse Catalog' },
  
  // Parts Page
  'parts.title': { ru: 'Автозапчасти и товары', uz: 'Ehtiyot qismlar va tovarlar', en: 'Parts & Goods' },
  'parts.allCategories': { ru: 'Все категории', uz: 'Barcha kategoriyalar', en: 'All Categories' },
  'parts.category.engine': { ru: 'Двигатель', uz: 'Dvigatel', en: 'Engine Parts' },
  'parts.category.transmission': { ru: 'Трансмиссия', uz: 'Transmissiya', en: 'Transmission' },
  'parts.category.suspension': { ru: 'Подвеска', uz: 'Osma', en: 'Suspension' },
  'parts.category.brakes': { ru: 'Тормоза', uz: 'Tormozlar', en: 'Brakes' },
  'parts.category.electronics': { ru: 'Электроника', uz: 'Elektronika', en: 'Electronics' },
  'parts.category.interior': { ru: 'Салон', uz: 'Salon', en: 'Interior Parts' },
  'parts.category.wheels': { ru: 'Колеса и диски', uz: 'G\'ildiraklar va disklar', en: 'Wheels and Rims' },
  'parts.category.body': { ru: 'Кузов', uz: 'Kuzov', en: 'Body Parts' },
  'parts.inStock': { ru: 'В наличии', uz: 'Omborda bor', en: 'In Stock' },
  'parts.outOfStock': { ru: 'Нет в наличии', uz: 'Tugagan', en: 'Out of Stock' },
  
  // Dealers Page
  'dealers.title': { ru: 'Официальные дилеры', uz: 'Rasmiy dilerlar', en: 'Official Dealers' },
  'dealers.subtitle': { ru: 'Автомобили от проверенных официальных дилеров', uz: 'Tasdiqlangan rasmiy dilerlardan avtomobillar', en: 'Cars from verified official dealers' },
  'dealers.officialDealer': { ru: 'Официальный дилер', uz: 'Rasmiy diler', en: 'Official Dealer' },
  'dealers.warranty': { ru: 'Гарантия', uz: 'Kafolat', en: 'Warranty' },
  'dealers.certified': { ru: 'Сертифицированный', uz: 'Sertifikatlangan', en: 'Certified' },
  
  // Special Equipment Page
  'special.title': { ru: 'Спецтехника', uz: 'Maxsus texnika', en: 'Special Equipment' },
  'special.subtitle': { ru: 'Грузовая и специальная техника для бизнеса', uz: 'Biznes uchun yuk va maxsus texnika', en: 'Commercial and special equipment for business' },
  'special.category.trucks': { ru: 'Грузовики', uz: 'Yuk mashinalari', en: 'Trucks' },
  'special.category.buses': { ru: 'Автобусы', uz: 'Avtobuslar', en: 'Buses' },
  'special.category.trailers': { ru: 'Прицепы', uz: 'Tirkamalar', en: 'Trailers' },
  'special.category.construction': { ru: 'Строительная техника', uz: 'Qurilish texnikasi', en: 'Construction Machinery' },
  'special.category.agricultural': { ru: 'Сельхозтехника', uz: 'Qishloq xo\'jaligi texnikasi', en: 'Agricultural Machinery' },
  'special.viewCategory': { ru: 'Смотреть категорию', uz: 'Kategoriyani ko\'rish', en: 'View Category' },
  'special.itemsAvailable': { ru: 'доступно', uz: 'mavjud', en: 'available' },
  
  // Services Page
  'services.title': { ru: 'Ремонт и услуги', uz: 'Ta\'mirlash va xizmatlar', en: 'Repair & Services' },
  'services.subtitle': { ru: 'Автосервисы и ремонтные услуги в вашем регионе', uz: 'Sizning hududingizdagi avtoservis va ta\'mirlash xizmatlari', en: 'Auto services and repair services in your region' },
  'services.selectRegion': { ru: 'Выберите регион', uz: 'Hududni tanlang', en: 'Select Region' },
  'services.region.tashkent': { ru: 'Ташкент', uz: 'Toshkent', en: 'Tashkent' },
  'services.region.samarkand': { ru: 'Самарканд', uz: 'Samarqand', en: 'Samarkand' },
  'services.region.bukhara': { ru: 'Бухара', uz: 'Buxoro', en: 'Bukhara' },
  'services.region.andijan': { ru: 'Андижан', uz: 'Andijon', en: 'Andijan' },
  'services.region.fergana': { ru: 'Фергана', uz: 'Farg\'ona', en: 'Fergana' },
  'services.region.namangan': { ru: 'Наманган', uz: 'Namangan', en: 'Namangan' },
  'services.servicesCount': { ru: 'сервисов', uz: 'servislar', en: 'services' },
  'services.address': { ru: 'Адрес', uz: 'Manzil', en: 'Address' },
  'services.phone': { ru: 'Телефон', uz: 'Telefon', en: 'Phone' },
  'services.workingHours': { ru: 'Режим работы', uz: 'Ish vaqti', en: 'Working Hours' },
  'services.rating': { ru: 'Рейтинг', uz: 'Reyting', en: 'Rating' },
  'services.viewOnMap': { ru: 'Смотреть на карте', uz: 'Xaritada ko\'rish', en: 'View on Map' },
  
  // News Page
  'news.title': { ru: 'Автомобильные новости', uz: 'Avtomobil yangiliklari', en: 'Automotive News' },
  'news.subtitle': { ru: 'Последние новости автомобильного рынка', uz: 'Avtomobil bozorining so\'nggi yangiliklari', en: 'Latest automotive market news' },
  'news.allCategories': { ru: 'Все новости', uz: 'Barcha yangiliklar', en: 'All News' },
  'news.category.market': { ru: 'Рынок', uz: 'Bozor', en: 'Market' },
  'news.category.prices': { ru: 'Цены', uz: 'Narxlar', en: 'Prices' },
  'news.category.premium': { ru: 'Премиум', uz: 'Premium', en: 'Premium' },
  'news.category.reviews': { ru: 'Обзоры', uz: 'Sharhlar', en: 'Reviews' },
  'news.category.electric': { ru: 'Электромобили', uz: 'Elektromobillar', en: 'Electric Vehicles' },
  'news.readMore': { ru: 'Читать далее', uz: 'Davomini o\'qish', en: 'Read More' },
  'news.readTime': { ru: 'мин чтения', uz: 'daqiqa', en: 'min read' },
  'news.relatedNews': { ru: 'Похожие новости', uz: 'O\'xshash yangiliklar', en: 'Related News' },
  'news.backToNews': { ru: 'Вернуться к новостям', uz: 'Yangiliklarga qaytish', en: 'Back to News' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Detect browser language
const detectBrowserLanguage = (): Language => {
  const browserLang = navigator.language.toLowerCase();
  if (browserLang.startsWith('ru')) return 'ru';
  if (browserLang.startsWith('uz')) return 'uz';
  return 'en';
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language') as Language;
    return saved || detectBrowserLanguage();
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}