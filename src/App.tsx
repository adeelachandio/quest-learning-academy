/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/** @jsxRuntime classic */

// @ts-ignore React typings are unavailable in this project.
import React, { useState, useEffect } from 'react';
import AcademyChatbot from './components/AcademyChatbot';
// @ts-ignore Plain JS data file.
import { facultyMembers, ACADEMY_EMAIL } from './siteInfo.js';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  Clock, 
  Award, 
  GraduationCap, 
  ChevronRight,
  ChevronDown,
  Facebook,
  MessageSquare,
  Instagram,
  ArrowUp,
  ArrowUpRight,
  ShieldCheck,
  Star,
  Users,
  Plus,
  Minus,
  Twitter,
  Linkedin,
  Youtube
} from 'lucide-react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elementName: string]: any;
    }
  }
}

// Handles every in-page link: closes open panels, then scrolls once the page is unlocked.
const useInPageNavigation = () => {
  useEffect(() => {
    const onClick = (e: any) => {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute('href');
      const target = hash === '#' ? null : document.getElementById(hash.slice(1));
      if (hash !== '#' && !target) return;
      e.preventDefault();
      window.dispatchEvent(new Event('quest:navigate'));
      document.body.style.overflow = '';
      window.history.pushState(null, '', target ? hash : window.location.pathname + window.location.search);
      requestAnimationFrame(() => {
        if (target) target.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
};

// --- Shared Components ---

const Preloader = () => (
  // @ts-ignore Suppress missing react/jsx-runtime typings for this JSX file.
  <motion.div
    initial={{ opacity: 1 }}
    exit={{ opacity: 0, scale: 1.05 }}
    transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
    className="fixed inset-0 z-100 bg-paper flex flex-col items-center justify-center"
  >
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="w-24 h-24 bg-navy flex items-center justify-center mb-8 relative"
    >
      <span className="text-white font-serif text-4xl">Q</span>
      {/* Decorative pulse */}
      <motion.div 
        animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 bg-navy -z-10"
      />
    </motion.div>
    <div className="overflow-hidden w-32 h-px bg-navy/10 relative">
      <motion.div 
        initial={{ left: "-100%" }}
        animate={{ left: "100%" }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-gold w-1/2"
      />
    </div>
    <motion.span 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-6 text-[10px] font-bold tracking-[0.4em] uppercase text-gold"
    >
      In Pursuit of Excellence
    </motion.span>
  </motion.div>
);

const SectionHeading = ({ subtitle, title, centered = true }: { subtitle: string, title: string, centered?: boolean }) => (
  <div className={`mb-16 ${centered ? 'text-center max-w-2xl mx-auto' : ''}`}>
    <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block">{subtitle}</span>
    <h2 className="text-4xl md:text-5xl lg:text-6xl text-navy leading-tight">{title}</h2>
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const close = () => setIsMobileMenuOpen(false);
    window.addEventListener('quest:navigate', close);
    return () => window.removeEventListener('quest:navigate', close);
  }, []);

  const navLinks = [
    { name: 'Philosophy', href: '#about' },
    { name: 'Curriculum', href: '#courses' },
    { name: 'Faculty', href: '#faculty' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isMobileMenuOpen ? 'bg-transparent py-4' : isScrolled ? 'bg-white py-4 shadow-xl' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-350 mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center relative z-60">
          {/* Logo Section */}
          <a href="#" className="flex items-center space-x-4 group">
            <div className={`w-12 h-12 flex items-center justify-center transition-all duration-500 border-2 rounded-none ${isMobileMenuOpen ? 'bg-gold border-gold' : (isScrolled ? 'bg-navy border-navy' : 'bg-white/10 backdrop-blur-sm border-white/20')} group-hover:scale-105`}>
              <span className="text-white font-serif text-2xl">Q</span>
            </div>
            <div className="flex flex-col">
              <span className={`text-[17px] font-serif font-bold tracking-tight leading-none transition-colors ${!isMobileMenuOpen && isScrolled ? 'text-navy' : 'text-white'}`}>QUEST</span>
              <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-gold">Learning Academy</span>
            </div>
          </a>

          {/* Desktop Navigation with thin dividers style */}
          <div className="hidden md:flex items-center h-12 border-t border-b border-white/20 px-8 space-x-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${isScrolled ? 'text-navy hover:text-gold' : 'text-white hover:text-gold'}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            {/* Removed Register Now from Navbar as requested */}
          </div>

          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 relative z-70 transition-colors ${isScrolled && !isMobileMenuOpen ? 'text-navy' : 'text-white'}`}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
            className="fixed inset-0 bg-[#1A3673] z-55 md:hidden flex flex-col pt-28 px-10 h-dvh overflow-y-auto"
          >
            <div className="flex flex-col space-y-5">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-3xl font-serif text-white hover:text-gold transition-colors block pb-4 border-b border-white/10"
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a 
                href="#admission" 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => setIsMobileMenuOpen(false)} 
                className="bg-gold text-navy w-full py-6 text-center mt-6 text-sm font-bold uppercase tracking-[0.2em] rounded-sm"
              >
                Start Enrollment
              </motion.a>
            </div>
            
            <div className="mt-auto pt-10 pb-10 shrink-0">
              <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-gold/60 mb-6">Connect with us</p>
              <div className="space-y-4">
                <a href="tel:03042256745" className="text-white font-serif text-2xl block">0304 2256745</a>
                <p className="text-white/60 font-light text-sm">Gulistan-e-Sajjad, Hyderabad</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const StickyRegister = () => (
  <a
    href="#admission"
    className="absolute right-0 top-28 sm:top-1/3 z-20 h-10 inline-flex items-center justify-center bg-[#1A3673] text-white px-3 sm:px-5 font-bold uppercase tracking-[0.1em] sm:tracking-[0.2em] text-[10px] sm:text-[11px] hover:bg-gold transition-colors whitespace-nowrap rounded-l-sm shadow-2xl"
  >
    Register Now
  </a>
);

const Hero = () => (
  <section className="relative min-h-[calc(100svh-var(--dock-h))] flex flex-col overflow-hidden">
    <StickyRegister />

    {/* Full Page Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=2000" 
        alt="Education" 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-[#001A4D]/60" />
    </div>

    <div className="max-w-1400px mx-auto px-6 lg:px-12 w-full relative z-10 pt-44 sm:pt-32 flex-1 flex flex-col justify-center">
      <div className="max-w-4xl">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-left"
        >
          <span className="inline-block text-white text-[18px] sm:text-2xl font-serif italic mb-6">
            When ambition meets opportunity,
          </span>
          <h1 className="text-6xl sm:text-8xl md:text-9xl lg:text-[140px] text-white font-serif leading-[0.9] mb-4 sm:mb-8 tracking-tight">
            Anything is <br />
            <span className="font-bold underline decoration-gold/40 decoration-8 underline-offset-10px">Possible.</span>
          </h1>
        </motion.div>
      </div>
    </div>

      {/* Explore indicator: in normal flow so it can never cover the headline */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="relative z-10 self-center shrink-0 mt-6 mb-28 sm:mb-8 flex flex-col items-center group cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-white mb-4 group-hover:text-gold transition-colors">EXPLORE</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white group-hover:text-gold transition-colors"
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
  </section>
);

const About = () => {
  const philosophies = [
    { icon: <ShieldCheck size={24} />, title: "Academic Integrity", desc: "Highest standards of educational ethics and excellence." },
    { icon: <Star size={24} />, title: "Concept Focused", desc: "Moving beyond rote memorization to deep understanding." },
    { icon: <Award size={24} />, title: "Proven Track Record", desc: "Trusted by hundreds of students across Hyderabad." }
  ];

  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12 items-end mb-24">
          <div className="lg:col-span-2">
            <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-6 block">Our Philosophy</span>
            <h2 className="text-5xl md:text-6xl text-navy font-serif leading-tight">
              Dedicated to academic <br />
              <span className="italic font-light">excellence and innovation.</span>
            </h2>
          </div>
          <div className="lg:col-span-1">
            <p className="text-navy/60 leading-relaxed font-light">
              Quest Learning Academy is a professional educational institute helping students achieve academic success through expert guidance and career-focused preparation.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {philosophies.map((p, i) => (
            <motion.div 
              key={i}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 border border-navy/5 bg-paper/50"
            >
              <div className="text-gold mb-8">{p.icon}</div>
              <h4 className="text-2xl mb-4 font-serif">{p.title}</h4>
              <p className="text-sm text-navy/60 leading-relaxed font-light">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CourseCard = ({ title, desc, tag }: { title: string, desc: string, tag: string }) => (
  <div className="group relative border-b border-navy/5 py-12 flex flex-col md:flex-row md:items-center justify-between hover:bg-navy/0.02 transition-colors px-4">
    <div className="max-w-xl">
      <span className="text-[10px] font-bold text-gold uppercase tracking-[0.3em] mb-4 block">{tag}</span>
      <h4 className="text-3xl font-serif text-navy mb-4 group-hover:translate-x-2 transition-transform duration-500">{title}</h4>
      <p className="text-navy/50 text-sm font-light leading-relaxed">{desc}</p>
    </div>
    <div className="mt-8 md:mt-0 flex items-center">
      <a href="https://wa.me/923042256745" target="_blank" rel="noreferrer" className="flex items-center text-navy font-semibold tracking-widest uppercase text-[10px] group-hover:text-gold transition-colors">
        Read Syllabus <ArrowUpRight size={14} className="ml-2" />
      </a>
    </div>
  </div>
);

const Curriculum = () => (
  <section id="courses" className="py-16 bg-paper">
    <div className="max-w-6xl mx-auto px-6 lg:px-8">
      <SectionHeading subtitle="Curriculum" title="Specialized Programs" />
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { tag: "Medical", title: "MDCAT Prep", desc: "6-month intensive Biology, Chemistry, Physics mocks." },
          { tag: "Eng.", title: "ECAT Prep", desc: "Advanced physics and math for engineering entry." },
          { tag: "Law", title: "LAT Prep", desc: "Specialized analytical reasoning and GK focus." },
          { tag: "Varsity", title: "SU Entry", desc: "Targeted coaching for Sindh University bachelors." },
          { tag: "College", title: "Inter Prep", desc: "Coaching for Pre-Med, Pre-Eng, commerce XI/XII." },
          { tag: "Skills", title: "English Prof.", desc: "Academic communication and public speaking excellence." }
        ].map((course, i) => (
          <div key={i} className="bg-white p-8 border border-navy/5 relative overflow-hidden group hover:border-gold transition-colors">
            <span className="text-[10px] font-bold text-gold uppercase tracking-widest mb-4 block">{course.tag}</span>
            <h4 className="text-xl font-serif text-navy mb-3">{course.title}</h4>
            <p className="text-navy/50 text-xs font-light leading-relaxed mb-6">{course.desc}</p>
            <a href="https://wa.me/923042256745" className="text-[9px] font-bold uppercase tracking-widest text-navy inline-flex items-center group-hover:text-gold transition-colors">
              Syllabus <ArrowUpRight className="ml-1" size={12} />
            </a>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a href="#contact" className="inline-flex items-center justify-center border border-navy px-8 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-navy hover:text-white transition-all rounded-none">
          Custom Programs
        </a>
      </div>
    </div>
  </section>
);

interface FacultyMemberProps {
  key?: number;
  name: string;
  role: string;
  img: string;
}

const FacultyMember = ({ name, role, img }: FacultyMemberProps) => (
  <div className="text-center group w-full">
    <div className="relative mb-6 w-48 h-48 mx-auto rounded-full p-1.5 bg-linear-to-br from-gold via-paper to-navy shadow-lg group-hover:shadow-2xl group-hover:-translate-y-1 transition-all duration-500">
      <div className="w-full h-full rounded-full overflow-hidden border-4 border-white bg-paper">
        <img src={img} alt={name} width={480} height={480} decoding="async" className="w-full h-full object-cover" />
      </div>
    </div>
    <h4 className="text-lg font-serif mb-1 group-hover:text-gold transition-colors">{name}</h4>
    <p className="text-[9px] font-bold text-navy/40 uppercase tracking-[0.2em]">{role}</p>
  </div>
);

const Faculty = () => {
  // One set repeats the team enough times to fill wide screens; two sets make the loop seamless.
  const set = [...facultyMembers, ...facultyMembers, ...facultyMembers];

  return (
    <section id="faculty" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-4">
        <SectionHeading subtitle="Expertise" title="Learn from Visionaries" />
      </div>

      {/* Phones: stacked */}
      <div className="md:hidden grid grid-cols-1 gap-12 px-6">
        {facultyMembers.map((member, i) => (
          <FacultyMember key={i} name={member.name} role={member.role} img={member.img} />
        ))}
      </div>

      {/* Tablet and desktop: continuous loop */}
      <div className="hidden md:block relative">
        <motion.div
          className="flex w-max py-4"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, repeatType: 'loop', duration: 60, ease: 'linear' }}
        >
          {[...set, ...set].map((member, i) => (
            <div key={i} className="w-72 shrink-0" aria-hidden={i >= facultyMembers.length}>
              <FacultyMember name={member.name} role={member.role} img={member.img} />
            </div>
          ))}
        </motion.div>
        <div className="absolute top-0 left-0 h-full w-24 lg:w-40 bg-linear-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 h-full w-24 lg:w-40 bg-linear-to-l from-white to-transparent z-10 pointer-events-none" />
      </div>
    </section>
  );
};

const AdmissionForm = () => {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    program: 'MDCAT Prep',
    goals: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `*Quest Learning Academy Admission Application*\n\n*Name:* ${formData.name}\n*Contact:* ${formData.phone}\n*Program:* ${formData.program}\n*Academic Goals:* ${formData.goals}`;
    
    const whatsappUrl = `https://wa.me/923042256745?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');
    
    setSent(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev: typeof formData) => ({ ...prev, [name]: value }));
  };
  
  return (
    <section id="admission" className="py-24 sm:py-32 bg-navy text-white relative overflow-hidden">
      {/* Decorative BG element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-200 h-200 border border-white/5 rounded-full" />
      
      <div className="max-w-3xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-gold font-medium tracking-[0.3em] uppercase text-xs mb-4 block">Application Form</span>
          <h2 className="text-4xl sm:text-5xl font-serif mb-8 leading-tight">Ready to transform?</h2>
          <p className="text-white/40 font-light max-w-lg mx-auto">Fill out the formal application and our admission committee will contact you within 24 hours.</p>
        </div>

        {sent ? (
          <div className="text-center py-20 bg-white/5 border border-white/10 rounded-2xl p-8">
            <h3 className="text-3xl mb-4 font-serif">Application Sent to WhatsApp.</h3>
            <p className="text-white/60 mb-8">If the WhatsApp window didn't open automatically, please click below to complete your submission.</p>
            <div className="flex flex-col gap-4">
              <a 
                href={`https://wa.me/923042256745?text=${encodeURIComponent(`*Quest Learning Academy Admission Application*\n\n*Name:* ${formData.name}\n*Contact:* ${formData.phone}\n*Program:* ${formData.program}\n*Academic Goals:* ${formData.goals}`)}`}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                Open WhatsApp Manually
              </a>
              {ACADEMY_EMAIL && (
                <a href={`mailto:${ACADEMY_EMAIL}?subject=Admission%20Application&body=${encodeURIComponent(`Name: ${formData.name}\nContact: ${formData.phone}\nProgram: ${formData.program}\nAcademic Goals: ${formData.goals}`)}`} className="text-white underline text-sm">
                  Also send by email
                </a>
              )}
              <button onClick={() => setSent(false)} className="text-gold font-bold uppercase tracking-widest text-[10px]">Send another application</button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-8">
              <input 
                name="name"
                type="text" 
                placeholder="Full Name" 
                required 
                value={formData.name}
                onChange={handleInputChange}
                className="bg-transparent border-b border-white/20 pb-4 w-full focus:outline-none focus:border-gold transition-colors font-serif text-xl placeholder:text-white/20" 
              />
              <input 
                name="phone"
                type="tel" 
                placeholder="Primary Contact Number" 
                required 
                value={formData.phone}
                onChange={handleInputChange}
                className="bg-transparent border-b border-white/20 pb-4 w-full focus:outline-none focus:border-gold transition-colors font-serif text-xl placeholder:text-white/20" 
              />
            </div>
            <div className="relative">
              <select 
                name="program"
                value={formData.program}
                onChange={handleInputChange}
                className="bg-transparent border-b border-white/20 pb-4 w-full focus:outline-none focus:border-gold transition-colors font-serif text-xl appearance-none cursor-pointer pr-8"
              >
                <option value="MDCAT Prep" className="bg-navy">MDCAT Prep</option>
                <option value="ECAT Prep" className="bg-navy">ECAT Prep</option>
                <option value="LAT Prep" className="bg-navy">LAT Prep</option>
                <option value="Intermediate Classes" className="bg-navy">Intermediate Classes</option>
                <option value="English Language" className="bg-navy">English Language</option>
              </select>
              <ChevronRight className="absolute right-0 top-2 rotate-90 text-gold pointer-events-none" size={20} />
            </div>
            <textarea 
              name="goals"
              placeholder="Tell us about your academic goals" 
              rows={4} 
              required
              value={formData.goals}
              onChange={handleInputChange}
              className="bg-transparent border-b border-white/20 pb-4 w-full focus:outline-none focus:border-gold transition-colors font-serif text-xl placeholder:text-white/20 resize-none min-h-160px" 
            />
            <button type="submit" className="w-full h-16 bg-gold text-navy font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-white transition-all rounded-none">Submit Application</button>
          </form>
        )}
      </div>
    </section>
  );
};

const MapSection = () => (
  <section className="bg-white border-y border-navy/5">
    <div className="grid lg:grid-cols-2">
      <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
        <span className="text-gold font-medium tracking-[0.3em] uppercase text-[10px] sm:text-xs mb-6 block">Regional Center</span>
        <h3 className="text-3xl sm:text-4xl font-serif text-navy mb-8">Visit us in <br /> <span className="italic font-light">Memon Town</span></h3>
        <div className="space-y-6 text-navy/60 font-light">
          <div className="flex items-start">
            <MapPin size={24} className="text-gold mr-4 sm:mr-6 shrink-0" />
            <p className="text-base leading-snug">House No B-12, Memon Town, Gulistan-e-Sajjad, Qasimabad, Hyderabad</p>
          </div>
          <div className="flex items-center">
            <Clock size={20} className="text-gold mr-4 sm:mr-6 shrink-0" />
            <p className="text-base">Mon - Sat: 3:00 PM - 10:00 PM</p>
          </div>
        </div>
      </div>
      <div className="h-75 sm:h-87.5 lg:h-112.5 bg-paper">
        <iframe 
          title="Academy Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3604.288210355462!2d68.31885407517172!3d25.39517527758368!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c71ef69c366ff%3A0xe543c3f3f50438cf!2sQuest%20Learning%20Academy!5e0!3m2!1sen!2s!4v1715873945612!5m2!1sen!2s" 
          className="w-full h-full border-0 grayscale invert brightness-90 contrast-90"
          loading="lazy" 
        />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="bg-[#1A3673] text-white pt-16 pb-8 overflow-hidden relative text-sm">
    <div className="max-w-1400px mx-auto px-6 lg:px-12 relative z-10">
      <div className="grid lg:grid-cols-12 gap-12 mb-12">
        
        {/* Column 1: Logo and Address */}
        <div className="lg:col-span-4">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-12 h-12 bg-white flex items-center justify-center rounded-none">
              <span className="text-[#1A3673] font-serif text-2xl font-bold">Q</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-serif font-bold text-white tracking-widest">QUEST</span>
              <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-gold">Learning Academy</span>
            </div>
          </div>
          <div className="space-y-4 text-white/70 font-light leading-relaxed">
            <p>House No B-12, Memon Town, Gulistan-e-Sajjad, Hyderabad.</p>
            <p>Call: 0304 2256745</p>
            {ACADEMY_EMAIL && <p>Email: <a href={`mailto:${ACADEMY_EMAIL}`} className="hover:text-white">{ACADEMY_EMAIL}</a></p>}
          </div>
          <div className="pt-6">
            <a href="#admission" className="inline-flex items-center justify-center border border-white px-8 py-3 text-[10px] font-bold tracking-[0.2em] uppercase text-white hover:bg-white hover:text-navy transition-all duration-300 rounded-none">
              Inquire Now
            </a>
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div className="lg:col-span-3">
          <h5 className="text-[10px] font-bold tracking-[0.4em] uppercase text-gold mb-6 pb-2 border-b border-white/10">Navigation</h5>
          <ul className="grid grid-cols-2 gap-3 text-white/60 font-light">
            <li><a href="#about" className="hover:text-white transition-colors">Philosophy</a></li>
            <li><a href="#courses" className="hover:text-white transition-colors">Courses</a></li>
            <li><a href="#faculty" className="hover:text-white transition-colors">Faculty</a></li>
            <li><a href="#admission" className="hover:text-white transition-colors">Admissions</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Location</a></li>
          </ul>
        </div>

        {/* Column 3: Affiliations */}
        <div className="lg:col-span-5">
          <h5 className="text-[10px] font-bold tracking-[0.4em] uppercase text-gold mb-6 pb-2 border-b border-white/10">AFFILIATIONS</h5>
          <div className="grid grid-cols-2 gap-4 text-white/50">
            <div className="flex items-center space-x-3 group border border-white/5 bg-white/5 p-3 rounded-sm">
              <GraduationCap className="text-gold group-hover:scale-110 transition-transform" size={32} />
              <span className="font-bold text-[9px] uppercase tracking-widest leading-tight">Academic Standards</span>
            </div>
            <div className="flex items-center space-x-3 group border border-white/5 bg-white/5 p-3 rounded-sm">
              <Award className="text-gold group-hover:scale-110 transition-transform" size={32} />
              <span className="font-bold text-[9px] uppercase tracking-widest leading-tight">Certified Learning</span>
            </div>
          </div>
          
          <div className="mt-8 text-right relative h-10">
             <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="flex flex-col items-center absolute right-0 bottom-0 group"
              >
                <ArrowUp className="text-white group-hover:-translate-y-2 transition-transform duration-300" size={24} />
                <span className="text-[8px] font-bold tracking-[0.3em] uppercase text-white mt-1">BACK TO TOP</span>
              </button>
          </div>
        </div>
      </div>

      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] font-medium tracking-[0.2em] text-white/30 gap-4 text-center">
        <p>© 2027 The Quest Center | All Rights Reserved</p>
        <p>Website by <span className="text-white/40">Quest Tech</span></p>
      </div>
    </div>
  </footer>
);

const FloatingWhatsApp = () => (
  <motion.a
    whileHover={{ scale: 1.08 }}
    href="https://wa.me/923042256745"
    target="_blank"
    rel="noreferrer"
    aria-label="Chat with us on WhatsApp"
    className="dock-item fixed left-3 sm:left-8 z-40 w-12 h-12 aspect-square shrink-0 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg"
  >
    <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  </motion.a>
);

// Solid bar behind the floating actions, so page text never shows through them.
const ActionDock = () => <div aria-hidden="true" className="action-dock fixed inset-x-0 bottom-0 z-30 bg-white border-t border-navy/10" />;

export default function App() {
  useInPageNavigation();
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    // Standard page load simulation or actual load event
    const handleLoad = () => {
      setTimeout(() => setIsLoading(false), 2000); // Minimum time for smooth experience
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
      return () => window.removeEventListener('load', handleLoad);
    }
  }, []);

  return (
    <div className="relative antialiased selection:bg-gold selection:text-navy">
      <AnimatePresence>
        {isLoading && <Preloader />}
      </AnimatePresence>
      
      <Navbar />
      <main>
        <Hero />
        <About />
        <Curriculum />
        <Faculty />
        <AdmissionForm />
        <MapSection />
      </main>
      <Footer />
      <ActionDock />
      <FloatingWhatsApp />
      <AcademyChatbot />
    </div>
  );
}
