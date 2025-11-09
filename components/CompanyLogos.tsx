import { Store, Coffee, Utensils, Scissors, Home, ShoppingBag } from 'lucide-react';

function App() {
  const localBusinesses = [
    { name: 'Paradise Store', icon: Store },
    { name: 'Cafe Delight', icon: Coffee },
    { name: 'Spice Kitchen', icon: Utensils },
    { name: 'Style Salon', icon: Scissors },
    { name: 'Home Decor', icon: Home },
    { name: 'Fashion Hub', icon: ShoppingBag },
  ];

  return (
    <section className="bg-white py-12 border-t border-gray-100">
      <div className="container mx-auto px-4">
        <p className="text-center text-sm text-gray-500 mb-8 font-medium tracking-wide">
          TRUSTED BY LEADING BUSINESSES
        </p>

        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>

          <div className="flex animate-scroll">
            {[...localBusinesses, ...localBusinesses, ...localBusinesses].map((business, index) => (
              <div
                key={index}
                className="flex-shrink-0 flex items-center justify-center px-12 h-20"
              >
                <div className="flex items-center gap-3">
                  <business.icon className="w-10 h-10 text-gray-400" strokeWidth={1.5} />
                  <span className="text-lg font-semibold text-gray-500 whitespace-nowrap">
                    {business.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default App;
