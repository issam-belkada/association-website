import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import Eventspage from './pages/Eventspage.jsx';
import Errorpage from './pages/Errorpage.jsx';
import Homepage from './pages/Homepage.jsx';
import Teampage from './pages/Teampage.jsx';
import Newspage from './pages/Newspage.jsx';
import Joinuspage from './pages/Joinuspage.jsx';
import Loginpage from './pages/Loginpage.jsx';
import Signuppage from './pages/Signuppage.jsx';
import Donatepage from './pages/Danatepage.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <Errorpage />,
    children: [
      {
        path: '/',
        element: <Homepage />,
      },
      {
        path: 'allEvent',
        element: <Eventspage />, 
      },
      {
        path: 'allTeam',
        element: <Teampage />, 
      },
      {
        path: 'allNews',
        element: <Newspage />, 
      },
      {
        path: 'Joinus',
        element: <Joinuspage />, 
      },
      {
        path: 'Login',
        element: <Loginpage />, 
      },
      {
        path: 'Signup',
        element: <Signuppage />, 
      },
      {
        path: 'Donate',
        element: <Donatepage />, 
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
