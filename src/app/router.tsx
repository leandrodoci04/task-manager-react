import { createBrowserRouter, RouterProvider } from 'react-router';
import { paths } from '@/config/paths.ts';

const createAppRouter = () => {
  return createBrowserRouter([
    { path: paths.home.path, Component: paths.home.component },
    { path: paths.auth.path, Component: paths.auth.component, children: [
        { path: paths.auth.login.path, Component: paths.auth.login.component},
        { path: paths.auth.register.path, Component: paths.auth.register.component}
      ]}

    // {
    //   path: paths.auth.path,
    //   Component: paths.auth.path,
    //   children: [
    //     { path: paths.auth.login.path, Component: paths.auth.login.component },
    //     {
    //       path: paths.auth.register.path,
    //       Component: paths.auth.register.component,
    //     },
    //   ],
    // },
    // {
    //   path: paths.app.path,
    //   Component: paths.app.component,
    //   children: [
    //     {
    //       path: paths.app.dashboard.path,
    //       Component: paths.app.dashboard.component,
    //     },
    //     { path: paths.app.files.path, Component: paths.app.files.component },
    //     {
    //       path: paths.app.messages.path,
    //       Component: paths.app.messages.component,
    //     },
    //     { path: paths.app.tasks.path, Component: paths.app.tasks.component },
    //     {
    //       path: paths.app.profile.path,
    //       Component: paths.app.profile.component,
    //     },
    //     {
    //       path: paths.app.timeline.path,
    //       Component: paths.app.timeline.component,
    //     },
    //   ],
    // },
  ]);
};

const AppRouter = () => {
  const router = createAppRouter();

  return <RouterProvider router={router} />;
};
export default AppRouter;
