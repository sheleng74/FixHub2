import React from "react";
import { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    deviceType: '',
    issue: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi FixHub Home Labs, I would like to book a repair quote.%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Device Type:* ${formData.deviceType}%0A*Issue:* ${formData.issue}`;
    window.open(`https://wa.me/26775654988?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="bg-[#0B132B] py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal>
          <div className="bg-brand-primary text-white text-center py-6 mb-16 rounded-xl shadow-lg font-heading text-2xl sm:text-3xl tracking-widest uppercase px-4">
            DON'T REPLACE IT, LET US FIX IT!
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          {/* Form */}
          <ScrollReveal delay={0.1}>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-xl">
            <h3 className="text-2xl font-heading text-white mb-6">Request a Free Quote</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-white/80 mb-2">Full Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-white/80 mb-2">Phone Number (WhatsApp preferred)</label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors"
                  placeholder="+267 71 234 567"
                />
              </div>

              <div>
                <label htmlFor="device" className="block text-sm font-semibold text-white/80 mb-2">Device Type</label>
                <select
                  id="device"
                  required
                  value={formData.deviceType}
                  onChange={e => setFormData({...formData, deviceType: e.target.value})}
                  className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors appearance-none"
                >
                  <option value="" disabled>Select a device</option>
                  <option value="TV" className="text-brand-dark">TV</option>
                  <option value="LED Billboard/Signage" className="text-brand-dark">LED Billboard/Signage</option>
                  <option value="CNC Controller" className="text-brand-dark">CNC Controller</option>
                  <option value="Android Display" className="text-brand-dark">Android Display</option>
                  <option value="PlayStation/Xbox" className="text-brand-dark">PlayStation/Xbox</option>
                  <option value="iPhone" className="text-brand-dark">iPhone</option>
                  <option value="Other" className="text-brand-dark">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="issue" className="block text-sm font-semibold text-white/80 mb-2">Issue Description</label>
                <textarea
                  id="issue"
                  required
                  rows={4}
                  value={formData.issue}
                  onChange={e => setFormData({...formData, issue: e.target.value})}
                  className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-primary transition-colors resize-none"
                  placeholder="Please describe the problem you're experiencing..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
                Get My Free Quote
              </button>
            </form>
          </div>
          </ScrollReveal>

          {/* Contact Info & Map */}
          <ScrollReveal delay={0.2}>
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-heading text-white mb-8">Contact Information</h3>
              <div className="space-y-6">
                <a href="tel:+26775654988" className="flex items-center gap-4 text-white hover:text-brand-primary transition-colors group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20 group-hover:border-brand-primary transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Call or WhatsApp</p>
                    <p className="font-heading text-lg tracking-wider">+267 75654988</p>
                  </div>
                </a>
                
                <a href="mailto:fixhub.homelabs@gmail.com" className="flex items-center gap-4 text-white hover:text-brand-primary transition-colors group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20 group-hover:border-brand-primary transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Email Address</p>
                    <p className="font-heading text-lg">fixhub.homelabs@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-white group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
                    <MapPin className="w-5 h-5 text-brand-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-white/60">Location</p>
                    <p className="font-heading text-lg">Tlokweng, Gaborone, Botswana</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="h-64 rounded-2xl overflow-hidden border border-white/20 relative bg-white/5 flex items-center justify-center">
               <div className="absolute inset-0 opacity-20 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=Tlokweng,Gaborone&zoom=13&size=600x300&maptype=roadmap&style=feature:all|element:geometry|color:0x0B132B&style=feature:all|element:labels.text.fill|color:0x8ba2c4&style=feature:all|element:labels.text.stroke|visibility:off&style=feature:water|element:geometry|color:0x1C2541&sensor=false')] bg-cover bg-center mix-blend-luminosity"></div>
               <div className="relative z-10 flex flex-col items-center">
                 <MapPin className="w-8 h-8 text-brand-primary mb-2 animate-bounce" />
                 <span className="font-heading text-white text-sm tracking-widest bg-brand-primary px-4 py-1 rounded-full shadow-lg">TLOKWENG HQ</span>
               </div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
