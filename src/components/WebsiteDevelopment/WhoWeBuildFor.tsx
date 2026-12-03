import { Building2, HeartPulse, Briefcase, HardHat, UtensilsCrossed, ShoppingBag, Rocket, TrendingUp, Landmark, Layers } from 'lucide-react';

const industries = [
  {
    title: 'Real Estate',
    description: 'Property listings, project pages, enquiry forms and intuitive navigation that connect you with prospective buyers and investors.',
    icon: Building2,
  },
  {
    title: 'Healthcare',
    description: 'Structured service pages, doctor profiles, appointment enquiries and accessible layouts that build patient trust.',
    icon: HeartPulse,
  },
  {
    title: 'Corporate',
    description: 'A credible digital presence that communicates your company profile, services, achievements and business capabilities.',
    icon: Briefcase,
  },
  {
    title: 'Construction & Engineering',
    description: 'Showcase projects, technical capabilities, completed work and specialist services in a clear structure.',
    icon: HardHat,
  },
  {
    title: 'Hospitality & Restaurants',
    description: 'Organised service information, menus, accommodation details, reservation enquiries and location information.',
    icon: UtensilsCrossed,
  },
  {
    title: 'Retail & eCommerce',
    description: 'A convenient way for customers to explore products, compare options and complete purchases.',
    icon: ShoppingBag,
  },
];

const stages = [
  {
    title: 'Startups & New Businesses',
    description: 'A professional website that introduces your business and communicates your services.',
    icon: Rocket,
  },
  {
    title: 'Small & Medium Enterprises',
    description: 'A stronger digital presence, better customer accessibility and more opportunities for enquiries.',
    icon: TrendingUp,
  },
  {
    title: 'Established Companies',
    description: 'Upgraded websites with modern design, improved functionality and scalable development.',
    icon: Layers,
  },
  {
    title: 'Enterprise Businesses',
    description: 'Customised platforms for complex requirements, multiple departments and advanced functionality.',
    icon: Landmark,
  },
];

export default function WhoWeBuildFor() {
  return (
    <section className="w-full bg-[#FAFAFA] text-[#111111] py-20 md:py-28 px-4 sm:px-6 md:px-8 lg:px-12 border-t border-[#EEEEEE]">
      <div className="max-w-[1280px] mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 md:mb-16">
          <span className="text-xs font-bold tracking-[0.2em] text-[#007FFF] uppercase mb-4">
            INDUSTRIES WE SERVE
          </span>
          <h2 className="font-jakarta font-bold text-3xl sm:text-4xl md:text-5xl lg:text-[52px] text-[#111111] tracking-tight leading-[1.15] mb-5 max-w-4xl">
            Website Solutions for Every Business Model
          </h2>
          <p className="font-jakarta text-base sm:text-lg text-[#666666] font-medium leading-relaxed max-w-3xl">
            As a full-service web agency Dubai, we know different businesses need different digital experiences. A real estate company needs an effective property presentation, while an online retailer needs a convenient shopping journey.
          </p>
        </div>

        {/* Industries */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {industries.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className="bg-white rounded-[20px] border border-[#EEEEEE] p-6 md:p-7 flex gap-4 items-start transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)]"
            >
              <div className="w-11 h-11 shrink-0 rounded-xl bg-[#007FFF]/10 flex items-center justify-center">
                <Icon className="w-5 h-5 text-[#007FFF] stroke-[2.2]" />
              </div>
              <div>
                <h3 className="font-jakarta font-bold text-[17px] text-[#111111] tracking-tight mb-1.5">
                  {title}
                </h3>
                <p className="font-jakarta text-sm text-[#666666] font-medium leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Business stages */}
        <div className="mt-16 md:mt-20 bg-[#111111] rounded-[24px] md:rounded-[32px] p-7 sm:p-10 md:p-12">
          <div className="max-w-3xl mb-8 md:mb-10">
            <h3 className="font-jakarta font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-tight mb-3">
              For Startups, SMEs and Established Companies
            </h3>
            <p className="font-jakarta text-sm sm:text-base text-white/60 font-medium leading-relaxed">
              As a professional website agency Dubai, we deliver practical solutions that fit your current business needs while leaving room for future development.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {stages.map(({ title, description, icon: Icon }) => (
              <div key={title} className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-[18px] p-5 md:p-6">
                <Icon className="w-6 h-6 text-[#007FFF] stroke-[2.2] mb-4" />
                <h4 className="font-jakarta font-bold text-[15px] text-white tracking-tight mb-1.5">
                  {title}
                </h4>
                <p className="font-jakarta text-[13px] text-white/60 font-medium leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
