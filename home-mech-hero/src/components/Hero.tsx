import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { MapPin, Wrench, Clock } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20 md:py-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yIDItNCA0LTRzNCwyIDQsNHYyYzAgMi0yIDQtNCA0cy00LTItNC00di0yeiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
      
      <div className="container relative mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-4xl font-bold text-primary-foreground md:text-5xl lg:text-6xl">
            Expert Mechanics & Technicians at Your Doorstep
          </h1>
          <p className="mb-8 text-lg text-primary-foreground/90 md:text-xl">
            From cars to appliances, get professional repair services at home. Fast, reliable, and hassle-free.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/signup">
              <Button variant="hero" size="xl">
                Book a Service
              </Button>
            </Link>
            <Button variant="outline" size="xl" className="bg-background/95 hover:bg-background border-background">
              Learn More
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="flex flex-col items-center text-primary-foreground">
              <div className="mb-3 rounded-full bg-background/20 p-4">
                <Wrench className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">Expert Professionals</h3>
              <p className="text-sm text-primary-foreground/80">Certified mechanics & technicians</p>
            </div>
            
            <div className="flex flex-col items-center text-primary-foreground">
              <div className="mb-3 rounded-full bg-background/20 p-4">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">Live Tracking</h3>
              <p className="text-sm text-primary-foreground/80">Track your service in real-time</p>
            </div>
            
            <div className="flex flex-col items-center text-primary-foreground">
              <div className="mb-3 rounded-full bg-background/20 p-4">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="font-semibold">Quick Parts Delivery</h3>
              <p className="text-sm text-primary-foreground/80">1-2 days delivery from our warehouse</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
