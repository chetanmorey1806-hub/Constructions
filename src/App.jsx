import { Outlet, Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import QuickActions from './components/QuickActions.jsx'
import BusinessSchema from './components/BusinessSchema.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

import AdminLayout from './admin/AdminLayout.jsx'
import Dashboard from './admin/pages/Dashboard.jsx'
import CustomerList from './admin/pages/CustomerList.jsx'
import CustomerDetail from './admin/pages/CustomerDetail.jsx'
import ProjectList from './admin/pages/ProjectList.jsx'
import ProjectWorkspace from './admin/pages/ProjectWorkspace.jsx'
import DrawingRegister from './admin/pages/DrawingRegister.jsx'
import CostReport from './admin/pages/CostReport.jsx'
import WorkProgress from './admin/pages/WorkProgress.jsx'
import Settings from './admin/pages/Settings.jsx'

/** Public marketing site — header, footer and the mobile contact bar. */
function PublicLayout() {
  return (
    <>
      <BusinessSchema />
      <Header />
      <main>
        <Outlet />
      </main>
      <QuickActions />
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:slug" element={<ProjectDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Internal construction management console (modules 1–4). */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<ProjectList />} />
          <Route path="projects/:id" element={<ProjectWorkspace />} />
          <Route path="customers" element={<CustomerList />} />
          <Route path="customers/:id" element={<CustomerDetail />} />
          <Route path="drawings" element={<DrawingRegister />} />
          <Route path="progress" element={<WorkProgress />} />
          <Route path="costs" element={<CostReport />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </>
  )
}
