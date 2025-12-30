import { EventData } from './types';

export const MOCK_EVENT: EventData = {
  id: 'ev-101',
  title: 'CYBER-WARFARE: ETHICAL HACKING WORKSHOP',
  posterUrl: 'https://picsum.photos/600/800', // Placeholder
  amount: 499,
  currency: 'INR',
  date: 'March 14, 2026',
  time: '10:00 AM - 04:00 PM',
  venue: 'Quantum Hall, Block C',
  description: 'Dive into the matrix of network security. This intensive workshop covers penetration testing, vulnerability assessment, and digital forensics. Master the art of defense by learning the tools of the offense. Prerequisites: Basic networking knowledge and a laptop with Kali Linux installed.',
  category: 'Technical Workshop',
  coordinator: {
    name: 'Aryan Sterling',
    phone: '+91 98765 43210'
  }
};