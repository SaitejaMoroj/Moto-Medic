import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Star } from "lucide-react";
import Header from "./Header";

const BikeListing = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  const bikes = [
    {
      id: 1,
      name: "Royal Enfield Classic 350",
      brand: "Royal Enfield",
      price: 200000,
      image: "https://www.royalenfield.com/content/dam/royal-enfield/motorcycles/new-classic-350/classic-350-motorcycle-listing.jpg",
      rating: 4.6,
      year: 2023,
      fuel: "Petrol",
      transmission: "Manual",
    },
    {
      id: 2,
      name: "KTM Duke 390",
      brand: "KTM",
      price: 350000,
      image: "https://drive.google.com/uc?export=view&id=0rX2EmeW95Fe5bm4L",
      rating: 4.7,
      year: 2024,
      fuel: "Petrol",
      transmission: "Manual",
    },
    {
      id: 3,
      name: "Honda CB350RS",
      brand: "Honda",
      price: 250000,
      image: "https://share.google.com/PyR84tEvIDXQQdJF1",
      rating: 4.5,
      year: 2023,
      fuel: "Petrol",
      transmission: "Manual",
    },
    {
      id: 4,
      name: "Ather 450X",
      brand: "Ather",
      price: 170000,
      image: "https://share.google.com/45eM0rbEaLKQGi6ha",
      rating: 4.8,
      year: 2024,
      fuel: "Electric",
      transmission: "Automatic",
    },
    {
      id: 5,
      name: "Bajaj Pulsar NS200",
      brand: "Bajaj",
      price: 130000,
      image: "https://share.google.com/lhWSmkfWMZBNaYyQL",
      rating: 4.4,
      year: 2023,
      fuel: "Petrol",
      transmission: "Manual",
    },
    {
      id: 6,
      name: "Revolt RV400",
      brand: "Revolt",
      price: 120000,
      image: "https://share.google.com/YoxOMt0YyW7ezktvy",
      rating: 4.5,
      year: 2024,
      fuel: "Electric",
      transmission: "Automatic",
    },
    {
      id: 7,
      name: "TVS Apache RTR 160",
      brand: "TVS",
      price: 125000,
      image: "https://share.google.com/uBBAclgu0V71nM80Q",
      rating: 4.3,
      year: 2023,
      fuel: "Petrol",
      transmission: "Manual",
    },
    {
      id: 8,
      name: "Ola S1 Pro",
      brand: "Ola Electric",
      price: 150000,
      image: "https://share.google.com/a7D5UXrHq2iSVPsE8",
      rating: 4.7,
      year: 2024,
      fuel: "Electric",
      transmission: "Automatic",
    },
  ];

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 bg-slate-50 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <p className="text-gray-600">Find your perfect bike from our collection</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {bikes.map((bike) => (
              <Card key={bike.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="relative">
                  <img 
                    src={bike.image} 
                    alt={bike.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      // Fallback to a generic bike image if the URL fails
                      e.currentTarget.src = "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500&h=300&fit=crop";
                    }}
                  />
                  <button
                    onClick={() => toggleFavorite(bike.id)}
                    className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
                  >
                    <Heart 
                      className={`h-5 w-5 ${favorites.includes(bike.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                    />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold">
                    {bike.year}
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500 font-medium">{bike.brand}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{bike.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{bike.name}</h3>

                  <div className="flex items-center gap-3 mb-3 text-xs text-gray-600">
                    <span className="bg-gray-100 px-2 py-1 rounded">{bike.fuel}</span>
                    <span className="bg-gray-100 px-2 py-1 rounded">{bike.transmission}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Price</p>
                      <p className="text-xl font-bold text-blue-600">{formatPrice(bike.price)}</p>
                    </div>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      View Details
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BikeListing;