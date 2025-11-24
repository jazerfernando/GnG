import { Calendar, MessageCircle, Mail } from 'lucide-react';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function Contact() {
  const [ref, isVisible] = useIntersectionObserver({ threshold: 0.2 });

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Book Your Appointment
          </h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Ready for a transformation? Get in touch with us today
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div
            className={`text-center p-8 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-all duration-500 transform hover:-translate-y-2 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 transform transition-transform duration-300 hover:rotate-12">
              <Calendar className="w-8 h-8 text-slate-900" />
            </div>
            <h3 className="text-xl font-bold mb-3">Book Online</h3>
            <p className="text-slate-300 mb-4">
              Schedule your appointment online anytime
            </p>
            <button className="px-6 py-3 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-colors duration-300">
              Book Now
            </button>
          </div>

          <div
            className={`text-center p-8 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-all duration-500 transform hover:-translate-y-2 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0.15s' }}
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 transform transition-transform duration-300 hover:rotate-12">
              <MessageCircle className="w-8 h-8 text-slate-900" />
            </div>
            <h3 className="text-xl font-bold mb-3">Call Us</h3>
            <p className="text-slate-300 mb-4">
              Speak with our friendly team
            </p>
            <a
              href="tel:0220260044"
              className="inline-block px-6 py-3 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-colors duration-300"
            >
              022 026 0044
            </a>
          </div>

          <div
            className={`text-center p-8 bg-slate-800 rounded-2xl hover:bg-slate-700 transition-all duration-500 transform hover:-translate-y-2 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 transform transition-transform duration-300 hover:rotate-12">
              <Mail className="w-8 h-8 text-slate-900" />
            </div>
            <h3 className="text-xl font-bold mb-3">Email Us</h3>
            <p className="text-slate-300 mb-4">
              Outside WestCity Mall, 7 Catherine Street, Henderson, Auckland
            </p>
            <a
              href="mailto:info@gnghair.com"
              className="inline-block px-6 py-3 bg-white text-slate-900 rounded-lg font-semibold hover:bg-slate-100 transition-colors duration-300"
            >
              Send Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
