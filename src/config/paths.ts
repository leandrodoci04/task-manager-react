import Login from '../app/routes/auth/login.tsx';
import Register from '../app/routes/auth/register.tsx';
import Dashboard from '../app/routes/app/dashboard.tsx';
import Files from '../app/routes/app/files.tsx';
import Messages from '../app/routes/app/messages.tsx';
import Profile from '../app/routes/app/profile.tsx';
import Tasks from '../app/routes/app/tasks.tsx';
import Timeline from '../app/routes/app/timeline.tsx';
import LandingPage from '../app/routes/landing.tsx';

export const paths = {
  home: {
    path: '/',
    component: LandingPage,
  },
  auth: {
    login: {
      path: '/auth/login',
      component: Login,
    },
    register: {
      path: '/auth/register',
      component: Register,
    }
  },
  app: {
    dashboard: {
      path: '/app',
      component: Dashboard,
    },
    files: {
      path: '/files',
      component: Files,
    },
    messages: {
      path: '/messages',
      component: Messages,
    },
    profile: {
      path: '/profile',
      component: Profile,
    },
    tasks: {
      path: '/tasks',
      component: Tasks,
    },
    timeline: {
      path: '/timeline',
      component: Timeline,
    }
  }
}