import { createBrowserRouter } from 'react-router-dom';
import AppWithSidebar from './pages/AppWithSidebar';
import HistoryWithSidebar from './pages/HistoryWithSidebar';

const router = createBrowserRouter([
  { path: '/', element: <AppWithSidebar /> },
  { path: '/history', element: <HistoryWithSidebar /> },
]);

export default router;
