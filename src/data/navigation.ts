import type { NavItem, ScheduleItem, Stat } from "@/types";

export const navItems: NavItem[] = [
  { name: "Lorem", href: "#accueil" },
  { name: "Ipsum", href: "#services" },
  { name: "Dolor", href: "#apropos" },
  { name: "Sit", href: "#temoignages" },
  { name: "Amet", href: "#contact" },
];

export const stats: Stat[] = [
  { id: 1, value: "100+", label: "Lorem ipsum" },
  { id: 2, value: "100+", label: "Dolor sit amet" },
  { id: 3, value: "100%", label: "Consectetur" },
  { id: 4, value: "100h", label: "Adipiscing elit" },
];

export const schedule: ScheduleItem[] = [
  { day: "Lorem - Ipsum", hours: "00:00 - 00:00" },
  { day: "Dolor", hours: "00:00 - 00:00" },
  { day: "Sit", hours: "Fermé" },
];
