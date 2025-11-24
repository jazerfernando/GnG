import { Scissors } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function Services() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.1 });

  const services = [
    {
      icon: Scissors,
      category: 'Hair List',
      items: [
        { name: 'Man fade', price: '$35' },
        { name: 'Man cut', price: 'From $30' },
        { name: 'Woman Style Cut', price: 'From $55' },
        { name: 'Shampoo & Shortcut', price: '$65' },
        { name: 'Shampoo & Mediumcut', price: '$75' },
        { name: 'Shampoo & Longcut', price: 'From $90' },
        { name: 'Shampoo & Finger-dry', price: '$25' },
        { name: 'Blow dry', price: 'From $50' },
        { name: 'Regrowth', price: 'From $70' },
        { name: 'Half Highlights with Toner', price: 'From $220' },
        { name: 'Full Highlights with Toner', price: 'From $340' },
        { name: 'Perm', price: 'From $150' },
        { name: 'Digital Perm', price: 'From $250' },
        { name: 'Hair Up', price: 'From $95' },
        { name: 'Keratin Straighten', price: 'From $200' },
        { name: 'Permanent Straighten', price: 'From $250' },
      ],
    },
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Quality procedures and exceptional service at reasonable prices
          </p>
        </div>

        <div className="grid md:grid-cols-1 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 0.15}s` }}
              >
                <div className="flex items-center mb-6">
                  <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center mr-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {service.category}
                  </h3>
                </div>

                <div className="space-y-4">
                  {service.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0 hover:bg-slate-50 px-3 -mx-3 rounded-lg transition-colors duration-200"
                    >
                      <span className="text-slate-700 font-medium">{item.name}</span>
                      <span className="text-slate-900 font-bold">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-slate-600 italic">
            Prices may vary based on hair length and condition. Consultation available.
          </p>
        </div>
      </div>
    </section>
  );
}
