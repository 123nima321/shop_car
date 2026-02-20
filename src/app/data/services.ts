export type Region = 'tashkent' | 'samarkand' | 'bukhara' | 'andijan' | 'fergana' | 'namangan';

export interface Service {
  id: string;
  name: string;
  region: Region;
  address: string;
  phone: string;
  workingHours: string;
  rating: number;
  services: string[];
  image: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export const mockServices: Service[] = [
  // Tashkent
  {
    id: 's1',
    name: 'AutoExpert Service',
    region: 'tashkent',
    address: 'г. Ташкент, Юнусабадский район, ул. Амир Темур, 108',
    phone: '+998 71 200 00 01',
    workingHours: '09:00 - 20:00',
    rating: 4.8,
    services: ['Диагностика', 'Ремонт двигателя', 'Кузовной ремонт', 'Шиномонтаж'],
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  },
  {
    id: 's2',
    name: 'Premium Auto Service',
    region: 'tashkent',
    address: 'г. Ташкент, Яккасарайский район, ул. Бабура, 45',
    phone: '+998 71 200 00 02',
    workingHours: '08:00 - 19:00',
    rating: 4.9,
    services: ['Техобслуживание', 'Замена масла', 'Тормозная система', 'Подвеска'],
    image: 'figma:asset/e702d2e6ad384eae7c5f3e4a852f48ce4173835d.png',
  },
  {
    id: 's3',
    name: 'Mega Service Center',
    region: 'tashkent',
    address: 'г. Ташкент, Чиланзарский район, ул. Катартал, 28',
    phone: '+998 71 200 00 03',
    workingHours: '09:00 - 21:00',
    rating: 4.7,
    services: ['Электрика', 'Компьютерная диагностика', 'Ремонт АКПП', 'Детейлинг'],
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  },
  {
    id: 's4',
    name: 'Quick Fix Auto',
    region: 'tashkent',
    address: 'г. Ташкент, Мирзо-Улугбекский район, ул. Фараби, 12',
    phone: '+998 71 200 00 04',
    workingHours: '08:00 - 20:00',
    rating: 4.6,
    services: ['Экспресс-сервис', 'Замена фильтров', 'Развал-схождение', 'Кондиционер'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  },
  
  // Samarkand
  {
    id: 's5',
    name: 'Samarkand Auto Center',
    region: 'samarkand',
    address: 'г. Самарканд, ул. Шохи Зинда, 67',
    phone: '+998 66 200 00 01',
    workingHours: '09:00 - 19:00',
    rating: 4.5,
    services: ['Общий ремонт', 'Диагностика', 'Шиномонтаж', 'Кузовные работы'],
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  },
  {
    id: 's6',
    name: 'ProService Samarkand',
    region: 'samarkand',
    address: 'г. Самарканд, ул. Регистан, 34',
    phone: '+998 66 200 00 02',
    workingHours: '08:30 - 18:30',
    rating: 4.7,
    services: ['Техобслуживание', 'Ремонт подвески', 'Тормоза', 'Замена масла'],
    image: 'figma:asset/9bfaeeed4d521dfe060d1602b78bfac8bce73fd4.png',
  },
  
  // Bukhara
  {
    id: 's7',
    name: 'Bukhara Motors',
    region: 'bukhara',
    address: 'г. Бухара, ул. Накшбанди, 89',
    phone: '+998 65 200 00 01',
    workingHours: '09:00 - 18:00',
    rating: 4.4,
    services: ['Ремонт двигателя', 'Диагностика', 'Электрика', 'Шиномонтаж'],
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  },
  {
    id: 's8',
    name: 'Expert Auto Bukhara',
    region: 'bukhara',
    address: 'г. Бухара, ул. Ляби Хауз, 22',
    phone: '+998 65 200 00 02',
    workingHours: '08:00 - 19:00',
    rating: 4.6,
    services: ['Техобслуживание', 'Кондиционер', 'Развал-схождение', 'Детейлинг'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  },
  
  // Andijan
  {
    id: 's9',
    name: 'Andijan Service Plus',
    region: 'andijan',
    address: 'г. Андижан, ул. Бобура, 45',
    phone: '+998 74 200 00 01',
    workingHours: '09:00 - 20:00',
    rating: 4.5,
    services: ['Общий ремонт', 'Диагностика', 'Тормозная система', 'Подвеска'],
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  },
  {
    id: 's10',
    name: 'Auto-Master Andijan',
    region: 'andijan',
    address: 'г. Андижан, ул. Навои, 78',
    phone: '+998 74 200 00 02',
    workingHours: '08:00 - 19:00',
    rating: 4.7,
    services: ['Ремонт АКПП', 'Электрика', 'Замена масла', 'Шиномонтаж'],
    image: 'figma:asset/d3f780edd102dd503670c0161d0f085ef8871fbc.png',
  },
  
  // Fergana
  {
    id: 's11',
    name: 'Fergana Auto Service',
    region: 'fergana',
    address: 'г. Фергана, ул. Аль-Фергани, 56',
    phone: '+998 73 200 00 01',
    workingHours: '09:00 - 19:00',
    rating: 4.6,
    services: ['Диагностика', 'Ремонт двигателя', 'Кузовные работы', 'Детейлинг'],
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  },
  {
    id: 's12',
    name: 'Premium Service Fergana',
    region: 'fergana',
    address: 'г. Фергана, ул. Мустакиллик, 91',
    phone: '+998 73 200 00 02',
    workingHours: '08:30 - 20:00',
    rating: 4.8,
    services: ['Техобслуживание', 'Подвеска', 'Тормоза', 'Развал-схождение'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  },
  
  // Namangan
  {
    id: 's13',
    name: 'Namangan Auto Center',
    region: 'namangan',
    address: 'г. Наманган, ул. Туркистон, 33',
    phone: '+998 69 200 00 01',
    workingHours: '09:00 - 18:00',
    rating: 4.4,
    services: ['Общий ремонт', 'Диагностика', 'Замена масла', 'Шиномонтаж'],
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800',
  },
  {
    id: 's14',
    name: 'Quick Auto Namangan',
    region: 'namangan',
    address: 'г. Наманган, ул. Навоий, 112',
    phone: '+998 69 200 00 02',
    workingHours: '08:00 - 19:00',
    rating: 4.5,
    services: ['Экспресс-сервис', 'Электрика', 'Кондиционер', 'Тормозная система'],
    image: 'figma:asset/bfdb700540cd18c8f92c7903058ed5770f78ecd6.png',
  },
];