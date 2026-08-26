import { createBrowserRouter, Navigate } from 'react-router-dom'
import App from '../App'
import { CounterPage } from '../pages/CounterPage'
import { NotFound } from '../pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <CounterPage />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
])
