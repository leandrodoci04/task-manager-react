import Login from '@/app/routes/auth/login.tsx';
import Register from '@/app/routes/auth/register.tsx';
import Dashboard from '@/app/routes/app/dashboard.tsx';
import Files from '@/app/routes/app/files.tsx';
import Messages from '@/app/routes/app/messages.tsx';
import Profile from '@/app/routes/app/profile.tsx';
import Tasks from '@/app/routes/app/tasks.tsx';
import Timeline from '@/app/routes/app/timeline.tsx';
import LandingPage from '@/app/routes/landing.tsx';
import DashboardLayout from '@/app/routes/app/_layout.tsx';
import AuthLayout from '@/app/routes/auth/_layout';

export const paths = {
  home: {
    path: '/',
    component: LandingPage,
  },
  auth: {
    path: '/auth',
    component: AuthLayout,
    login: {
      path: 'login',
      component: Login,
    },
    register: {
      path: 'register',
      component: Register,
    },
  },
  app: {
    path: 'app',
    component: DashboardLayout,
    dashboard: {
      index: true,
      component: Dashboard,
    },
    files: {
      path: 'files',
      component: Files,
    },
    messages: {
      path: 'messages',
      component: Messages,
    },
    profile: {
      path: 'profile',
      component: Profile,
    },
    tasks: {
      path: 'tasks',
      component: Tasks,
    },
    timeline: {
      path: 'timeline',
      component: Timeline,
    },
  },
};
