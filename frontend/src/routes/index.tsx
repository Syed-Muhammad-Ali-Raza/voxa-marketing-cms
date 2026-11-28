import { createBrowserRouter, Navigate } from 'react-router-dom';
import { MarketingLayout } from '../layouts/MarketingLayout';
import { AdminLayout } from '../layouts/AdminLayout';
import { RequireAuth } from '../components/admin/RequireAuth';
import { Home } from '../pages/Home';
import { Features } from '../pages/Features';
import { Solutions } from '../pages/Solutions';
import { Pricing } from '../pages/Pricing';
import { About } from '../pages/About';
import { Contact } from '../pages/Contact';
import { Blog } from '../pages/Blog';
import { BlogDetail } from '../pages/BlogDetail';
import { Faq } from '../pages/Faq';
import { NotFound } from '../pages/NotFound';

// Vite injects BASE_URL from vite.config.ts; it is the repo subpath on Pages.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

export const router = createBrowserRouter([
  {
    element: <MarketingLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/features', element: <Features /> },
      { path: '/solutions', element: <Solutions /> },
      { path: '/pricing', element: <Pricing /> },
      { path: '/about', element: <About /> },
      { path: '/contact', element: <Contact /> },
      { path: '/blog', element: <Blog /> },
      { path: '/blog/:slug', element: <BlogDetail /> },
      { path: '/faq', element: <Faq /> },
    ],
  },
  {
    path: '/admin/login',
    lazy: async () => {
      const { AdminLogin } = await import('../pages/admin/AdminLogin');
      return { Component: AdminLogin };
    },
  },
  {
    path: '/admin',
    element: (
      <RequireAuth>
        <AdminLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <Navigate to="/admin/dashboard" replace /> },
      {
        path: 'dashboard',
        lazy: async () => {
          const { AdminDashboard } = await import('../pages/admin/AdminDashboard');
          return { Component: AdminDashboard };
        },
      },
      {
        path: 'messages',
        lazy: async () => {
          const { AdminMessages } = await import('../pages/admin/AdminMessages');
          return { Component: AdminMessages };
        },
      },
      {
        path: ':resource',
        lazy: async () => {
          const { ResourcePage } = await import('../pages/admin/ResourcePage');
          return { Component: ResourcePage };
        },
      },
    ],
  },
  { path: '*', element: <NotFound /> },
], { basename });