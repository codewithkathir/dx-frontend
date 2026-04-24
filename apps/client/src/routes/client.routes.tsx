import { RouteObject } from 'react-router-dom';
import ProtectedRoute from '@shared/src/utils/auth/ProtectedRoute';
import { lazyLoad } from '@shared/src/components/lazy';

const ClientLayout = lazyLoad(() => import('../layout/ClientLayout'));
const ClientDashboard = lazyLoad(() => import('../pages/ClientDashboard'));
const Login = lazyLoad(() => import('../pages/Login'));

export const clientRoutes: RouteObject[] = [
  {
    path: '/login',
    element: <Login />,
  },
  {
    element: <ProtectedRoute allowedRole="client" redirectTo="/login" />,
    children: [
      {
        path: '/',
        element: <ClientLayout />,
        children: [
          {
            index: true,
            element: <ClientDashboard />,
          },
        ],
      },
    ],
  },
];
