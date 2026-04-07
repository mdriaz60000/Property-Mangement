import NMContainer from '../shared/MNContainer';
import ServiceCard from '../shared/ServiceCard';
import { 
  CalendarCheck, 
  MessageSquare, 
  BarChart3, 
  ShieldCheck, 
  Sparkles, 
  Headphones 
} from 'lucide-react'; // or your icon library of choice

// Map icon names to components
const iconMap = {
  CalendarCheck: CalendarCheck,
  MessageSquare: MessageSquare,
  BarChart3: BarChart3,
  ShieldCheck: ShieldCheck,
  Sparkles: Sparkles,
  Headphones: Headphones
};

const services = [
  {
    icon: "CalendarCheck",
    name: "Manage Property Listings",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  },
  {
    icon: "MessageSquare",
    name: "Manage Customer Bookings",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  },
  {
    icon: "BarChart3",
    name: "Schedule House Cleaning",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  },
  {
    icon: "ShieldCheck",
    name: "Monitor Guest Reviews",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  },
  {
    icon: "Sparkles",
    name: "Track & Report Expenses",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  },
  {
    icon: "Headphones",
    name: "Guest Inquiry & Support",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. "
  }
];

const Services = () => {
  return (
    <div>
      <NMContainer
        title={
          <>
            Our <span className="text-primary">Services</span>
          </>
        }
        description="Lorem ipsum dolor sit amet..."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-16 2xl:px-24">
        
        {services.map((service, i) => {
          const Icon = iconMap[service.icon as keyof typeof iconMap];

          return (
            <ServiceCard
              key={i}
              service={service}
              Icon={Icon}
            />
          );
        })}

      </div>
    </div>
  );
};

export default Services;