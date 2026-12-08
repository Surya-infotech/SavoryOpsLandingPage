import { Suspense, lazy } from 'react';
import { Box } from '@mui/material';
import { useAppSettings } from '../context/AppSettingsContext.jsx';
import SEOHead from '../components/SEO/SEOHead';
import Hero from '../components/HomeSections/Hero';
import SystemEcosystem from '../components/HomeSections/SystemEcosystem';

const Features = lazy(() => import('../components/HomeSections/Features'));
const OrderTypes = lazy(() => import('../components/HomeSections/OrderTypes'));
const Reports = lazy(() => import('../components/HomeSections/Reports'));
const EmployeeRoles = lazy(() => import('../components/HomeSections/EmployeeRoles'));
const Benefits = lazy(() => import('../components/HomeSections/Benefits'));
const FreeSoftware = lazy(() => import('../components/HomeSections/FreeSoftware'));
const Languages = lazy(() => import('../components/HomeSections/Languages'));
const AppDownloads = lazy(() => import('../components/HomeSections/AppDownloads'));
const HomeFAQ = lazy(() => import('../components/HomeSections/HomeFAQ'));
const Reviews = lazy(() => import('../components/HomeSections/Reviews'));
const ContactUs = lazy(() => import('./ContactUs'));
const CTA = lazy(() => import('../components/CTA'));

const Home = () => {
  const { softwareName } = useAppSettings();

  return (
    <Box className="home-page">
      <SEOHead
        title="SavoryOps — Complete Restaurant Management System & POS SaaS"
        description="Streamline your restaurant operations with SavoryOps. All-in-one POS, kitchen order tickets (KOT), ingredient inventory, multi-branch reporting, and staff scheduling."
        keywords={[
          "restaurant management system",
          "restaurant POS software",
          "kitchen display system",
          "restaurant inventory tracking",
          "multi-branch restaurant software",
          "cloud POS SaaS"
        ]}
        primaryKeyword="Restaurant Management System"
      />
      <Hero />
      <SystemEcosystem />
      <Suspense fallback={null}>
        <Features />
        <OrderTypes />
        <Reports />
        <EmployeeRoles />
        <Benefits />
        <FreeSoftware />
        <Languages />
        <AppDownloads />
        <HomeFAQ />
        <Reviews />
        <ContactUs />
        <Box id="cta" className="home-cta">
          <CTA
            title="Ready to Transform Your Restaurant?"
            description={`Empower your business with ${softwareName} — the modern cloud operating system built for effortless operations`}
          />
        </Box>
      </Suspense>
    </Box>
  );
};

export default Home;