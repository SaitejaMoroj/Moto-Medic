import { Calendar, Wrench, MapPin, CheckCircle } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      icon: Calendar,
      title: "Book Service",
      description: "Choose your service and schedule a convenient time through our app."
    },
    {
      icon: MapPin,
      title: "Track Live",
      description: "Track your assigned mechanic in real-time as they head to your location."
    },
    {
      icon: Wrench,
      title: "Get Fixed",
      description: "Expert repairs at your doorstep. Missing parts? We deliver from our warehouse in 1-2 days."
    },
    {
      icon: CheckCircle,
      title: "All Done",
      description: "Pay securely and enjoy your repaired vehicle or appliance. Rate your experience!"
    }
  ];

  return (
    <section id="how-it-works" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Getting your repairs done has never been easier. Just four simple steps!
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-primary text-primary-foreground shadow-lg">
                <step.icon className="h-8 w-8" />
              </div>
              <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                {index + 1}
              </div>
              <h3 className="mb-2 text-xl font-bold">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
