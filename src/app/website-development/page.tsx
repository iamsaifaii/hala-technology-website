import { Metadata } from 'next';
import Navbar from '@/components/Navbar/Navbar';
import Website from '@/components/WebsiteDevelopment/Website';
import WebDesignShowcase from '@/components/WebsiteDevelopment/WebDesignShowcase';
import TrustedSection from '@/components/WebsiteDevelopment/TrustedSection';
import WebsiteServices from '@/components/WebsiteDevelopment/WebsiteServices';
import FeaturedWork from '@/components/WebsiteDevelopment/FeaturedWork';
import WebDesignGrowth from '@/components/WebsiteDevelopment/WebDesignGrowth';
import ProcessSection from '@/components/WebsiteDevelopment/ProcessSection';
import Testimonials from '@/components/Home/Testimonials/Testimonials';
import WebDevFAQ from '@/components/WebsiteDevelopment/WebDevFAQ';
import WhoWeBuildFor from '@/components/WebsiteDevelopment/WhoWeBuildFor';
import PerformanceAndMarketing from '@/components/WebsiteDevelopment/PerformanceAndMarketing';
import ClosingCTA from '@/components/WebsiteDevelopment/ClosingCTA';
import Footer from '@/components/Home/Footer';
import dynamic from 'next/dynamic';
import ServiceSchema from '@/components/SEO/ServiceSchema';

const ContactCTA = dynamic(() => import('@/components/Home/ContactCTA/ContactCTA'));
const LatestBlogsSection = dynamic(() => import('@/components/Blogs/LatestBlogsSection'));

export const metadata: Metadata = {
  title: 'Website Design Company in Dubai | Hala Technology',
  description:
    'Hala Technology is a Website Design Company in Dubai building custom, responsive and SEO-friendly websites that turn visitors into customers.',
  keywords: [
    'website design company in dubai',
    'web development services in dubai',
    'web development dubai',
    'website design dubai',
    'custom web development uae',
    'e-commerce website development dubai',
    'responsive web design dubai',
  ],
  openGraph: {
    title: 'Website Design Company in Dubai | Hala Technology',
    description:
      'Hala Technology is a Website Design Company in Dubai building custom, responsive and SEO-friendly websites that turn visitors into customers.',
    url: 'https://halatechnology.ae/web-development-services-in-dubai',
    images: [
      {
        url: 'https://halatechnology.ae/og-image.png',
        secureUrl: 'https://halatechnology.ae/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Website Design Company in Dubai - Hala Technology',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Website Design Company in Dubai | Hala Technology',
    description:
      'Hala Technology is a Website Design Company in Dubai building custom, responsive and SEO-friendly websites that turn visitors into customers.',
    images: ['https://halatechnology.ae/og-image.png'],
  },
  alternates: {
    canonical: 'https://halatechnology.ae/web-development-services-in-dubai',
  },
};

export default function WebsiteDevelopmentPage() {
  return (
    <div className="font-jakarta bg-[#111111] text-[#111] overflow-x-hidden min-h-screen flex flex-col">
      <ServiceSchema
        name="Website Design & Development in Dubai"
        description="Hala Technology is a Website Design Company in Dubai building custom, responsive and SEO-friendly websites that turn visitors into customers."
        url="https://halatechnology.ae/web-development-services-in-dubai"
        serviceType="Website Design and Development"
      />
      <Navbar />
      <main className="flex-grow w-full">
        <Website />
        <TrustedSection />
        <WebsiteServices />
        <FeaturedWork />
        <WebDesignGrowth />
        <WhoWeBuildFor />
        <PerformanceAndMarketing />
        <ProcessSection />
        <WebDesignShowcase />
        <Testimonials />
        <WebDevFAQ />
        <ClosingCTA />
        <ContactCTA contained={true} />
        <LatestBlogsSection />
      </main>
      <div className="bg-white w-full relative z-20">
        <Footer />
      </div>
    </div>
  );
}
