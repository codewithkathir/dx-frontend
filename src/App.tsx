// import { RouterProvider, createBrowserRouter } from 'react-router-dom';

// import { clientRoutes } from '@apps/client/src/routes/client.routes';
// import { adminRoutes } from '@apps/admin/src/routes/admin.routes';
// import Unauthorized from '@apps/shared/src/pages/Unauthorized';

// const router = createBrowserRouter([
//   ...clientRoutes,
//   ...adminRoutes,
//    {
//     path: '/unauthorized',
//     element: <Unauthorized />,
//   },
// ]);

// export default function App() {
//   return <RouterProvider router={router} />;
// }


import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { clientRoutes } from "@apps/client/src/routes/client.routes";
import { adminRoutes } from "@apps/admin/src/routes/admin.routes";
import Unauthorized from "@apps/shared/src/pages/Unauthorized"; 

import { getAuth } from "@shared/src/utils/auth/authStorage";
import { setAuth } from "@src/store/slices/authSlice";

const router = createBrowserRouter([
  ...clientRoutes,
  ...adminRoutes,
  {
    path: "/unauthorized",
    element: <Unauthorized />,
  },
]);

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const user = getAuth();

    if (user) {
      dispatch(setAuth({ user }));
    }
  }, []);

  return <RouterProvider router={router} />;
}
