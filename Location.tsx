import { MapPin, Clock, Phone } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function Location() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 });

  const hours = [
    { day: 'Monday', time: '9:30 AM – 5:00 PM' },
    { day: 'Tuesday', time: '9:30 AM – 5:00 PM' },
    { day: 'Wednesday', time: '9:30 AM – 5:00 PM' },
    { day: 'Thursday', time: '9:30 AM – 5:00 PM' },
    { day: 'Friday', time: '9:30 AM – 5:00 PM' },
    { day: 'Saturday', time: '9:30 AM – 5:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ];

  return (
    <section id="location" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Visit Us
          </h2>
          <p className="text-xl text-slate-600">
            Conveniently located in West Auckland
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="bg-slate-50 rounded-2xl p-8 h-full">
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Address</h3>
                    <p className="text-slate-600">
                      Outside WestCity Mall, 7 Catherine Street, Henderson
                      <br />
                      Auckland, New Zealand
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Contact</h3>
                    <p className="text-slate-600">
                      Phone: 022 026 0044
                      <br />
                      Email: Sarah19187@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-4">Hours</h3>
                    <div className="space-y-2">
                      {hours.map((schedule, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center text-sm"
                        >
                          <span className="text-slate-700 font-medium">
                            {schedule.day}
                          </span>
                          <span className="text-slate-600">{schedule.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            <div className="bg-slate-200 rounded-2xl overflow-hidden h-full min-h-[500px] relative group">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600 font-medium">Map Location</p>
                  <p className="text-sm text-slate-500 mt-2">
                    Outside WestCity Mall, 7 Catherine Street, Henderson
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
