
export interface Program {
  id: string;
  title: string;
  duration: string;
  description: string;
  price: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  avatar: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
