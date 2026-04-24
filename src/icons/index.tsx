import {
  FiGrid,
  FiCalendar,
  FiUser,
  FiUsers,
} from "react-icons/fi";
import React from 'react'

import {
  MdDashboard,
} from "react-icons/md";

/**
 * App Icons (centralized)
 */

export const GridIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <FiGrid {...props} />
);

export const CalenderIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <FiCalendar {...props} />
);

export const UserCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <FiUser {...props} />
);

export const UsersIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <FiUsers {...props} />
);

export const DashboardIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <MdDashboard {...props} />
);
