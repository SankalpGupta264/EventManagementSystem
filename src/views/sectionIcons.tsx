import {
  BadgeIndianRupee,
  CalendarDays,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  Package,
  Users,
  UserRoundCheck
} from 'lucide-react';
import { Section } from '../models/types';

export const sectionIcons: Record<Section, JSX.Element> = {
  dashboard: <LayoutDashboard size={19} />,
  events: <CalendarDays size={19} />,
  clients: <Users size={19} />,
  crews: <UserRoundCheck size={19} />,
  eventTypes: <ClipboardList size={19} />,
  pricing: <Package size={19} />,
  payments: <CreditCard size={19} />,
  reports: <BadgeIndianRupee size={19} />
};
