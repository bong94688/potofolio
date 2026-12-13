import { Navigate, Route, Routes } from 'react-router-dom';
import IdeApp from './pages/ide/IdeApp';
import ProjectDetail from './pages/detail/ProjectDetail';

export default function App() {
  return (
    <>
      <Routes>
        <Route path='/review' element={<Navigate to='/' replace />} />
        <Route path='/:name' element={<ProjectDetail />} />
      </Routes>

      <IdeApp />
    </>
  );
}
