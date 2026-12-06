import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ExpertisePage } from './pages/ExpertisePage.tsx';
import { ProjectsPage } from './pages/ProjectsPage.tsx';
import { ExperiencePage } from './pages/ExperiencePage.tsx';
import { EngagementsPage } from './pages/EngagementsPage.tsx';
import { LearningPage } from './pages/LearningPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { NotFoundPage } from './pages/NotFoundPage.tsx';
import { ProjectDetailPage } from './pages/ProjectDetailPage.tsx';
import { TutoringPage } from './pages/TutoringPage.tsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="expertise" element={<ExpertisePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:slug" element={<ProjectDetailPage />} />
          <Route path="experience" element={<ExperiencePage />} />
          <Route path="engagements" element={<EngagementsPage />} />
          <Route path="tutoring" element={<TutoringPage />} />
          <Route path="learning" element={<LearningPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
