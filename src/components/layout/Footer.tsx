import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-30 pt-32 pb-12 mt-20">
      {/* Background Bleed Transition */}
      <div className="absolute -top-16 inset-x-0 h-16 bg-gradient-to-b from-transparent to-slate-950/90 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 bottom-0 bg-slate-950/90 pointer-events-none" />

      {/* Decorative Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-800/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-900/10 rounded-full blur-[100px] translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <img 
                src="/carmel_dept/main_logo-1-scaled.webp" 
                alt="Carmel Hospital" 
                className="h-28 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity"
              />
            </div>
            <div className="flex items-center gap-4">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all duration-300 border border-white/5 hover:border-transparent">
                  <Icon className="w-4 h-4 stroke-[1.5]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-[0.7rem]">Quick Links</h3>
            <ul className="space-y-4">
              {['About Carmel', 'Our Doctors', 'Specialities', 'Health Packages', 'Career', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-teal-300 transition-colors text-sm flex items-center gap-3 group text-slate-300 font-medium">
                    <span className="w-1 h-px bg-slate-500 group-hover:bg-teal-400 group-hover:w-4 transition-all duration-300" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialities */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-[0.7rem]">Centres of Excellence</h3>
            <ul className="space-y-4">
              {['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Obstetrics & Gynaecology'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-teal-300 transition-colors text-sm flex items-center gap-3 group text-slate-300 font-medium">
                    <span className="w-1 h-px bg-slate-500 group-hover:bg-teal-400 group-hover:w-4 transition-all duration-300" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-[0.7rem]">Connect</h3>
            <ul className="space-y-5 mb-8">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5 stroke-[1.5]" />
                <span className="text-sm leading-relaxed text-slate-300 font-medium">Carmel Hospital, Asokapuram, Aluva, Kerala 683101</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-teal-400 shrink-0 stroke-[1.5]" />
                <span className="text-sm text-slate-300 font-medium">+91 484 262 4444</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-teal-400 shrink-0 stroke-[1.5]" />
                <span className="text-sm text-slate-300 font-medium">info@carmelhosp.org</span>
              </li>
            </ul>

            <div className="bg-white/10 backdrop-blur-md p-6 rounded-[1.5rem] border border-white/20">
              <h4 className="text-white text-[0.7rem] font-bold uppercase tracking-widest mb-4">Working Hours</h4>
              <ul className="space-y-3 text-sm text-slate-300 font-medium">
                <li className="flex justify-between items-center">
                  <span>Emergency:</span>
                  <span className="text-teal-300 font-bold text-[0.7rem] tracking-widest uppercase">24/7</span>
                </li>
                <li className="flex justify-between items-center border-t border-white/10 pt-3">
                  <span>OPD:</span>
                  <span className="text-white text-[0.7rem] font-bold tracking-widest uppercase">8:30 AM - 5:00 PM</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 pb-24 md:pb-0 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-400 text-center md:text-left font-medium tracking-wide">
            &copy; {new Date().getFullYear()} Carmel Hospital. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-[0.7rem] tracking-widest uppercase font-bold text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
