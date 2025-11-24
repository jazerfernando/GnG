import { Award, Heart, Sparkles } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function About() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 });

  const features = [
    {
      icon: Award,
      title: 'Expert Stylists',
      description: 'Our team of experienced professionals brings years of expertise to every appointment',
    },
    {
      icon: Heart,
      title: 'Personalized Care',
      description: 'We take the time to understand your unique style and preferences',
    },
    {
      icon: Sparkles,
      title: 'Premium Products',
      description: 'Only the finest quality products for exceptional results',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            West Auckland's Premier Hair Salon
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Located outside Westcity Mall of Henderson, we're proud to be the most trusted name in hair care and beauty services
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`p-8 bg-slate-50 rounded-2xl hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 0.2}s` }}
              >
                <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-6 transform transition-transform duration-300 hover:rotate-12">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
