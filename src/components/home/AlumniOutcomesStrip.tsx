'use client';

interface AlumniCard {
  name: string;
  role: string;
  prev: string;
  hike: string;
  company: string;
  bgClass: string;
  avatar: string;
}

const ROW_1: AlumniCard[] = [
  {
    name: 'Rohan Kulkarni',
    role: 'AI Product Engineer at Google',
    prev: 'Ex-Analyst at Infosys',
    hike: '165% Hike',
    company: 'Google',
    bgClass: 'from-[#1B4332] via-[#2D6A4F] to-[#40916C]',
    avatar: '/testimonials/testimonial-1.jpg',
  },
  {
    name: 'Ananya Verma',
    role: 'Applied ML Engineer at Razorpay',
    prev: 'Ex-QA Engineer at TCS',
    hike: '142% Hike',
    company: 'Razorpay',
    bgClass: 'from-[#06123D] via-[#1E1B4B] to-[#312E81]',
    avatar: '/testimonials/testimonial-2.jpg',
  },
  {
    name: 'Siddharth Nair',
    role: 'Senior Automation Lead at Amazon',
    prev: 'Ex-Ops Associate',
    hike: '210% Hike',
    company: 'amazon',
    bgClass: 'from-[#1F2421] via-[#2B2D42] to-[#3D405B]',
    avatar: '/testimonials/testimonial-4.jpg',
  },
  {
    name: 'Priya Deshmukh',
    role: 'AI Growth Strategist at Swiggy',
    prev: 'Ex-Content Executive',
    hike: '130% Hike',
    company: 'Swiggy',
    bgClass: 'from-[#4A2C2A] via-[#6D3B32] to-[#8C4A32]',
    avatar: '/testimonials/testimonial-3.jpg',
  },
];

const ROW_2: AlumniCard[] = [
  {
    name: 'Karan Malhotra',
    role: 'Software Engineer II at Microsoft',
    prev: 'Ex-SDE I at Cognizant',
    hike: '185% Hike',
    company: 'Microsoft',
    bgClass: 'from-[#0B3954] via-[#087E8B] to-[#1D4E89]',
    avatar: '/testimonials/testimonial-5.jpg',
  },
  {
    name: 'Arjun Subramanian',
    role: 'AI Systems Architect at Flipkart',
    prev: 'Ex-Support Engineer',
    hike: '220% Hike',
    company: 'Flipkart',
    bgClass: 'from-[#3B2F2F] via-[#5C4742] to-[#7B5E57]',
    avatar: '/testimonials/testimonial-7.jpg',
  },
  {
    name: 'Meera Krishnan',
    role: 'Data & AI Analyst at Meesho',
    prev: 'Ex-Junior Analyst',
    hike: '155% Hike',
    company: 'meesho',
    bgClass: 'from-[#1D3557] via-[#2A4D69] to-[#4B86B4]',
    avatar: '/testimonials/testimonial-6.jpg',
  },
  {
    name: 'Vikramaditya Joshi',
    role: 'ML Ops Engineer at Blinkit',
    prev: 'Ex-Systems Admin',
    hike: '175% Hike',
    company: 'blinkit',
    bgClass: 'from-[#283618] via-[#3A5A40] to-[#588157]',
    avatar: '/testimonials/testimonial-8.jpg',
  },
];

const ROW_3: AlumniCard[] = [
  {
    name: 'Devansh Agarwal',
    role: 'Computer Scientist at Adobe',
    prev: 'Ex-Backend Engineer',
    hike: '214% Hike',
    company: 'Adobe',
    bgClass: 'from-[#2B193D] via-[#44318D] to-[#2A1B3D]',
    avatar: '/testimonials/testimonial-9.jpg',
  },
  {
    name: 'Lakshmi Shaw',
    role: 'AI Solutions Engineer at Uber',
    prev: 'Ex-Implementation Eng',
    hike: '160% Hike',
    company: 'Uber',
    bgClass: 'from-[#14213D] via-[#1D3557] to-[#2C5282]',
    avatar: '/testimonials/testimonial-11.jpg',
  },
  {
    name: 'Sneha Iyer',
    role: 'Product Manager (AI) at PhonePe',
    prev: 'Ex-Business Analyst',
    hike: '148% Hike',
    company: 'PhonePe',
    bgClass: 'from-[#240046] via-[#3C096C] to-[#5A189A]',
    avatar: '/testimonials/testimonial-10.jpg',
  },
  {
    name: 'Aryan Chatterjee',
    role: 'GenAI Engineer at Zomato',
    prev: 'Ex-Full Stack Dev',
    hike: '190% Hike',
    company: 'zomato',
    bgClass: 'from-[#374151] via-[#4B5563] to-[#1F2937]',
    avatar: '/testimonials/testimonial-1.jpg',
  },
];

function AlumniPhotoCard({ card }: { card: AlumniCard }) {
  return (
    <div
      className={`relative flex h-[136px] w-[285px] shrink-0 overflow-hidden bg-gradient-to-r ${card.bgClass} text-white shadow-md sm:h-[156px] sm:w-[370px]`}
    >
      {/* Left Info Column */}
      <div className="relative z-10 flex w-[62%] sm:w-[60%] flex-col justify-between p-3 sm:p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-bold leading-tight text-white">
              {card.name}
            </h3>
          </div>
          <p className="mt-1 text-[11px] leading-snug text-white/90">{card.role}</p>
          <p className="mt-0.5 text-[10px] text-white/70">{card.prev}</p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-base font-extrabold tracking-tight text-white">
            {card.company}
          </span>
          <span className="rounded bg-emerald-400/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-200 border border-emerald-300/30">
            {card.hike}
          </span>
        </div>
      </div>

      {/* Right Portrait Column */}
      <div className="relative h-full w-[38%] sm:w-[40%]">
        <img
          src={card.avatar}
          alt={card.name}
          className="h-full w-full object-cover object-top"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/35 to-transparent" />
      </div>
    </div>
  );
}

export default function AlumniOutcomesStrip() {
  return (
    <section id="stories" className="overflow-hidden border-b border-slate-200 bg-white py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#312E81]">
            ALUMNI &amp; PLACEMENTS
          </div>
          <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#030A21]">
            People Behind EduLama Outcomes
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Learners who upskilled with AI workflows, landed new roles, and accelerated their
            salary trajectories.
          </p>
        </div>
      </div>

      {/* 3-Row Alternating Horizontal Scrolling Photo Cards inside Faded Container */}
      <div className="mx-auto mt-8 sm:mt-10 max-w-7xl px-0 sm:px-6">
        <div className="space-y-3 sm:space-y-5 overflow-hidden">
          <div className="marquee-strip overflow-hidden">
            <div className="animate-marquee-row">
              {[...ROW_1, ...ROW_1].map((card, i) => (
                <AlumniPhotoCard key={`r1-${card.name}-${i}`} card={card} />
              ))}
            </div>
          </div>

          <div className="marquee-strip overflow-hidden">
            <div className="animate-marquee-reverse">
              {[...ROW_2, ...ROW_2].map((card, i) => (
                <AlumniPhotoCard key={`r2-${card.name}-${i}`} card={card} />
              ))}
            </div>
          </div>

          <div className="marquee-strip overflow-hidden">
            <div className="animate-marquee-slow">
              {[...ROW_3, ...ROW_3].map((card, i) => (
                <AlumniPhotoCard key={`r3-${card.name}-${i}`} card={card} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
