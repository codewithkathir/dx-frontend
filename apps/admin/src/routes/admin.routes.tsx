import { RouteObject } from 'react-router-dom';
import ProtectedRoute from '@shared/src/utils/auth/ProtectedRoute';
import { lazyLoad } from '@shared/src/components/lazy';
import FormDemo from '@apps/shared/src/components/form/FormDemo';
import AdminForgotPassword from '../pages/AdminForgotPassword';
import AdminResetPassword from '../pages/AdminResetPassword';
import {UsersPage} from '../pages/AdminUserManagemnet';
// import UserForm from '@apps/shared/src/components/form/UserForm';
// import ProfileForm from '@apps/shared/src/components/form/ProfileForm';
// import UserFormPage from '@apps/shared/src/pages/UserFormPage';

// Lazy-loaded components
const AdminLayout = lazyLoad(() => import('../layout/AdminLayout'));
const AdminDashboard = lazyLoad(() => import('../pages/AdminDashboard'));
const AdminLogin = lazyLoad(() => import('../pages/AdminLogin'));
const AdminProfile = lazyLoad(() => import('../pages/AdminProfile'));
const UnderDevelopment = lazyLoad(() => import('@shared/src/pages/UnderDevelopment'));
const Employees = lazyLoad(() => import('../pages/AdminEmployees'));

export const adminRoutes: RouteObject[] = [
  {
    path: '/admin',
    children: [
      {
        index: true,
        element: <AdminLogin />,
      },
      {
        path: "forgot-password",
        element: <AdminForgotPassword />,
      },
      {
        path: "reset-password",
        element: <AdminResetPassword />,
      },
      {
        element: (
          <ProtectedRoute allowedRole={1} redirectTo="/admin" />
        ),
        children: [
          {
            element: <AdminLayout />,
            children: [
              {
                path: 'dashboard',
                element: <AdminDashboard />,
              },
              {
                path: 'project',
                element: <UnderDevelopment />,
              },
              {
                path: 'profile',
                element: <AdminProfile />,
              },
              {
                path: 'users',
                element: <UsersPage />,
              },
              {
                path: 'employees',
                element: <Employees />,
              },
              // {
              //   path: 'form',
              //   element: <ProfileForm />,
              // },
            ],
          },
        ],
      },
    ],
  },
];
