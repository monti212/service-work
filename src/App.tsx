import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

const HomePage = lazy(() => import('./pages/HomePage'));
const NewToNAPage = lazy(() => import('./pages/NewToNAPage'));
const MeetingsPage = lazy(() => import('./pages/MeetingsPage'));
const LovedOnesPage = lazy(() => import('./pages/LovedOnesPage'));
const LiteraturePage = lazy(() => import('./pages/LiteraturePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="w-8 h-8 border-3 border-sand-200 border-t-teal-600 rounded-full animate-spin" />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/new-to-na" element={<NewToNAPage />} />
            <Route path="/meetings" element={<MeetingsPage />} />
            <Route path="/loved-ones" element={<LovedOnesPage />} />
            <Route path="/literature" element={<LiteraturePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
