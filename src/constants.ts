
import { type Service } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    name: '30-Day Anti-Inflammatory Guide',
    description: 'A comprehensive PDF guide with 60+ recipes designed to reduce inflammation.',
    price: 29.99,
    type: 'pdf',
    image: 'https://picsum.photos/seed/nutrition1/600/400'
  },
  {
    id: '2',
    name: 'Personalized Meal Planning',
    description: '1-on-1 coaching for a custom 4-week meal plan based on your DNA profile.',
    price: 149.99,
    type: 'coaching',
    image: 'https://picsum.photos/seed/nutrition2/600/400'
  },
  {
    id: '3',
    name: 'Online Consultation',
    description: '60-minute virtual session to discuss your health goals and history.',
    price: 85.00,
    type: 'appointment',
    image: 'https://picsum.photos/seed/nutrition3/600/400'
  },
  {
    id: '4',
    name: 'Keto Kickstart Bundle',
    description: 'Master the ketogenic diet with this PDF guide and 2 check-in calls.',
    price: 199.00,
    type: 'coaching',
    image: 'https://picsum.photos/seed/nutrition4/600/400'
  }
];

export const TIME_SLOTS = [
  "09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"
];
