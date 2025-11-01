import ServiceCard from "./ServiceCard";
import { Car, Bike, Tv, Wind, WashingMachine, Truck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Services = () => {
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  const services = [
    {
      icon: Car,
      title: "Car Repair",
      description:
        "Complete car servicing, repairs, and maintenance for petrol and EV vehicles at your home.",
      path: "/cars", 
    },
    {
      icon: Bike,
      title: "Bike & Scooter",
      description:
        "Two-wheeler repairs and servicing for all makes and models, including electric bikes.",
        path:"/bikes",
    },
    {
      icon: Truck,
      title: "Heavy Vehicles",
      description:
        "Expert repair services for autos, trucks, and other commercial vehicles.",
    },
    {
      icon: Tv,
      title: "TV Repair",
      description:
        "Professional TV repair and installation services for all brands and sizes.",
    },
    {
      icon: Wind,
      title: "AC Service",
      description:
        "AC installation, repair, cleaning, and maintenance by certified technicians.",
    },
    {
      icon: WashingMachine,
      title: "Washing Machine",
      description:
        "Quick diagnosis and repair for all washing machine brands and models.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional repair and maintenance services for vehicles and home
            appliances, all at your doorstep.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              onClick={() =>
                service.path ? handleNavigate(service.path) : undefined
              }
              className={service.path ? "cursor-pointer" : ""}
            >
              <ServiceCard
                icon={service.icon}
                title={service.title}
                description={service.description}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
