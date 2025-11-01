import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Star } from "lucide-react";
import Header from "./Header";

const CarListing = () => {
  const [favorites, setFavorites] = useState<number[]>([]);

  const cars = [
    {
      id: 1,
      name: "Honda City",
      brand: "Honda",
      price: 1200000,
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400",
      rating: 4.5,
      year: 2023,
      fuel: "Petrol",
      transmission: "Manual"
    },
    {
      id: 2,
      name: "Hyundai Creta",
      brand: "Hyundai",
      price: 1500000,
      image: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400",
      rating: 4.7,
      year: 2024,
      fuel: "Diesel",
      transmission: "Automatic"
    },
    {
      id: 3,
      name: "Maruti Swift",
      brand: "Maruti",
      price: 800000,
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400",
      rating: 4.3,
      year: 2023,
      fuel: "Petrol",
      transmission: "Manual"
    },
    {
      id: 4,
      name: "Tata Nexon",
      brand: "Tata",
      price: 1100000,
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400",
      rating: 4.6,
      year: 2024,
      fuel: "Electric",
      transmission: "Automatic"
    },
    {
      id: 5,
      name: "Mahindra Scorpio",
      brand: "Mahindra",
      price: 1700000,
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400",
      rating: 4.4,
      year: 2023,
      fuel: "Diesel",
      transmission: "Manual"
    },
    {
      id: 6,
      name: "Kia Seltos",
      brand: "Kia",
      price: 1400000,
      image: "https://images.unsplash.com/photo-1617654112368-307921291f42?w=400",
      rating: 4.8,
      year: 2024,
      fuel: "Petrol",
      transmission: "Automatic"
    },
    {
      id: 7,
      name: "Toyota Fortuner",
      brand: "Toyota",
      price: 3500000,
      image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=400",
      rating: 4.9,
      year: 2024,
      fuel: "Diesel",
      transmission: "Automatic"
    },
    {
      id: 8,
      name: "MG Hector",
      brand: "MG",
      price: 1600000,
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400",
      rating: 4.5,
      year: 2023,
      fuel: "Petrol",
      transmission: "Automatic"
    }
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
      {/* Header stays on top */}
      <Header />

      {/* Main content */}
      <div className="flex-1 bg-slate-50 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <p className="text-gray-600">Find your perfect vehicle from our collection</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cars.map((car) => (
              <Card key={car.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="relative">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <button
                    onClick={() => toggleFavorite(car.id)}
                    className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:scale-110 transition-transform"
                  >
                    <Heart 
                      className={`h-5 w-5 ${favorites.includes(car.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
                    />
                  </button>
                  <div className="absolute bottom-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-semibold">
                    {car.year}
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500 font-medium">{car.brand}</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{car.rating}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900 mb-2">{car.name}</h3>

                  <div className="flex items-center gap-3 mb-3 text-xs text-gray-600">
                    <span className="bg-gray-100 px-2 py-1 rounded">{car.fuel}</span>
                    <span className="bg-gray-100 px-2 py-1 rounded">{car.transmission}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Price</p>
                      <p className="text-xl font-bold text-blue-600">{formatPrice(car.price)}</p>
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

export default CarListing;
