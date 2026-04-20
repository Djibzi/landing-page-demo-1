import React from "react";
import {
  Wrench,
  Paintbrush,
  Sparkles,
  RectangleHorizontal,
  Gem,
  ShieldCheck,
  Settings,
  Lock,
} from "lucide-react";
import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: 1,
    icon: <Wrench size={26} />,
    title: "Lorem ipsum",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
    icon: <Paintbrush size={26} />,
    title: "Dolor sit amet",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    id: 3,
    icon: <Sparkles size={26} />,
    title: "Consectetur",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    id: 4,
    icon: <RectangleHorizontal size={26} />,
    title: "Adipiscing elit",
    description:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    id: 5,
    icon: <Gem size={26} />,
    title: "Tempor incididunt",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus.",
  },
  {
    id: 6,
    icon: <ShieldCheck size={26} />,
    title: "Labore et dolore",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium totam rem.",
  },
  {
    id: 7,
    icon: <Settings size={26} />,
    title: "Magna aliqua",
    description:
      "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
  },
  {
    id: 8,
    icon: <Lock size={26} />,
    title: "Quis nostrud",
    description:
      "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit sed quia non.",
  },
];
