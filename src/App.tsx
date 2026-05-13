/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import JobVacancies from './components/JobVacancies';
import WorkProcess from './components/WorkProcess';
import Destinations from './components/Destinations';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-navy selection:bg-brand-gold selection:text-brand-navy">
      <Header />
      <main>
        <Hero />
        <Services />
        <WorkProcess />
        <JobVacancies />
        <Destinations />
        <Testimonials />
        <FAQ />
        <LeadForm />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
