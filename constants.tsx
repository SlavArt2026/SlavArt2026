
import { Workshop } from './types';

export const BRAND_NAME = 'Iron & Art';
export const STUDIO_NAME = 'SlavArt';
export const OWNER_NAME = 'סלבה שפירו';
export const OWNER_AGE = 32;
export const PHONE_NUMBER = '0506341115';
export const ADDRESS = 'ישורון 56, הוד השרון';
export const WHATSAPP_LINK = 'https://chat.whatsapp.com/H8zabBC4iMkJN4DOrVNmm9?mode=gi_t';
export const WHATSAPP_DIRECT = `https://wa.me/972${PHONE_NUMBER.substring(1)}`;

export const MOCK_WORKSHOPS: Workshop[] = [
  {
    id: '1',
    title: 'מעבר לקו: שחרור דרך צבע',
    date: '2024-06-15T19:00:00',
    location: ADDRESS,
    price: 550,
    maxParticipants: 12,
    currentParticipants: 8,
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800',
    description: 'סדנה ייעודית ללוחמים במילואים. בירה, בד קנבס ומרחב פתוח להוצאת העומס.',
    status: 'upcoming'
  },
  {
    id: '2',
    title: 'אבהות ומה שביניהם',
    date: '2024-06-22T20:00:00',
    location: ADDRESS,
    price: 600,
    maxParticipants: 10,
    currentParticipants: 10,
    image: 'https://images.unsplash.com/photo-1515516089376-88db1e26e9c0?q=80&w=800',
    description: 'מפגש לאבות טריים. שיח על אחריות וזהות חדשה דרך משיחות מכחול נועזות.',
    status: 'full'
  },
  {
    id: '3',
    title: 'כוח ושקט: מופשט גברי',
    date: '2024-07-05T18:30:00',
    location: ADDRESS,
    price: 480,
    maxParticipants: 15,
    currentParticipants: 4,
    image: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=800',
    description: 'למידה של טכניקות מופשטות להוצאת כעס ועומס רגשי. אין צורך בניסיון קודם.',
    status: 'upcoming'
  }
];

export const APP_THEME = {
  primary: '#c19a6b', 
  secondary: '#1a1a1a', 
  accent: '#7c2d12', 
  background: '#0a0a0a',
  text: '#e5e5e5'
};
