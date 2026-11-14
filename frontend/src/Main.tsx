import {createRoot} from 'react-dom/client';
import { RouterProvider} from 'react-router-dom';

import './Main.css';
import {StrictMode} from 'react';
import routes from './Router/routes';
import {QueryClientProvider} from '@tanstack/react-query';
import {queryClient} from './Queries/queryClient';

const root = document.getElementById('root');

function Main() {
  return <QueryClientProvider client={queryClient}><RouterProvider router={routes} /></QueryClientProvider>
}

createRoot(root!).render(<StrictMode><Main /></StrictMode>);
export default Main;
