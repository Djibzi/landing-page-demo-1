export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  initials: string;
  role: string;
  rating: number;
  text: string;
}

export interface Stat {
  id: number;
  value: string;
  label: string;
}

export interface NavItem {
  name: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface ScheduleItem {
  day: string;
  hours: string;
}