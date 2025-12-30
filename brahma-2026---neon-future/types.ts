export interface EventData {
  id: string;
  title: string;
  posterUrl: string;
  amount: number;
  currency: string;
  date: string;
  time: string;
  venue: string;
  description: string;
  category: string;
  coordinator: {
    name: string;
    phone: string;
  };
}