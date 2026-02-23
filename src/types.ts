
export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  type: 'pdf' | 'coaching' | 'appointment';
  image: string;
}

export interface AppointmentSlot {
  id: string;
  time: string;
  available: boolean;
}

export interface CartItem extends Service {
  quantity: number;
}
