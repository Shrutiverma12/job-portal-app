import { Route, Routes } from 'react-router-dom';
import './App.css';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import JobListingPage from './pages/JobListingPage';
import JobDetailsPage from './pages/JobDetailsPage';
import CompanyDashboard from './pages/CompanyDashboard';
import PostJobPage from './pages/PostJobPage';
import NotFoundPage from './pages/NotFoundPage';
import ApplicationPage from './pages/ApplicationPage';
import Layout from './common/Layout';

function App() {
  return (
    <>
      <Routes>
        <Route path='/login' element={<LoginPage />} />
        <Route path='/signup' element={<SignupPage />} />

        <Route path='/' element={<Layout />}>
          <Route path='/jobs' element={<JobListingPage />} />
          <Route path='/job/:id' element={<JobDetailsPage />} />
          <Route path='/company' element={<CompanyDashboard />} />
          <Route path='/company/post-job' element={<PostJobPage />} />
          <Route path='/applications' element={<ApplicationPage />} />
          <Route path='/*' element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;

// (JobDetailPage, ApplicationPage, PostJobPage);
