import { createBrowserRouter } from 'react-router-dom';
import { catalogLoader } from './loaders/catalogLoader';
import { CatalogPage } from './pages/CatalogPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <CatalogPage />,
    loader: catalogLoader,
  },
]);
