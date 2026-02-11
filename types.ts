
export interface Workshop {
  id: string;
  title: string;
  date: string;
  location: string;
  price: number;
  maxParticipants: number;
  currentParticipants: number;
  image: string;
  description: string;
  status: 'upcoming' | 'full' | 'completed';
}

export interface Participant {
  id: string;
  workshopId: string;
  fullName: string;
  email: string;
  phone: string;
  background: string;
  status: 'pending' | 'paid' | 'cancelled';
  registrationDate: string;
}

export enum View {
  LANDING = 'landing',
  BOOKING = 'booking',
  ADMIN = 'admin',
  SUCCESS = 'success'
}

export interface Stats {
  totalRevenue: number;
  totalParticipants: number;
  upcomingWorkshops: number;
}
