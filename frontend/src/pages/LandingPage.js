import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView } from "framer-motion";
import Marquee from "react-fast-marquee";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Navbar from "@/components/Navbar";
import api, { BACKEND_URL } from "@/lib/api";
import { toast } from "sonner";
import {
  GraduationCap, Users, ChartLineUp, BookOpen, PaintBrush,
  SoccerBall, TreeEvergreen, Phone, EnvelopeSimple, MapPin,
  ArrowRight, Star, Sparkle, Trophy
} from "@phosphor-icons/react";

const HERO_IMG = "https://images.unsplash.com/photo-1510758588288-aa8cf9445f5b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBwcmVzdGlnaW91cyUyMHVuaXZlcnNpdHklMjBjYW1wdXMlMjBhZXJpYWwlMjB2aWV3fGVufDB8fHx8MTc3NjMyMzQ0MHww&ixlib=rb-4.1.0&q=85";
const STUDENTS_IMG = "https://images.unsplash.com/photo-1758270705290-62b6294dd044?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwyfHxoYXBweSUyMGRpdmVyc2UlMjBoaWdoJTIwc2Nob29sJTIwc3R1ZGVudHMlMjBzdHVkeWluZyUyMGNhbXB1c3xlbnwwfHx8fDE3NzYzMjM0MjV8MA&ixlib=rb-4.1.0&q=85";
const ART_IMG = "https://images.unsplash.com/photo-1758522274945-7f000385a3dd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwcGFpbnRpbmclMjBhcnQlMjBjbGFzcyUyMGNhbnZhc3xlbnwwfHx8fDE3NzYzMjM0NDB8MA&ixlib=rb-4.1.0&q=85";
const SPORTS_IMG = "https://images.unsplash.com/photo-1721441905204-ea1b56b9d7d3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDV8MHwxfHNlYXJjaHwxfHxoaWdoJTIwc2Nob29sJTIwc3R1ZGVudHMlMjBwbGF5aW5nJTIwc3BvcnRzJTIwc29jY2VyfGVufDB8fHx8MTc3NjMyMzQ0MHww&ixlib=rb-4.1.0&q=85";
const CAMPUS_IMG = "https://images.unsplash.com/photo-1770827730835-221bd728c012?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Njd8MHwxfHNlYXJjaHwxfHxzY2hvb2wlMjBjYW1wdXMlMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwwfHx8fDE3NzYzMjM0MjV8MA&ixlib=rb-4.1.0&q=85";
const EVENT_IMG = "https://images.unsplash.com/photo-1774700096015-30bbbaf6fdbe?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxOTF8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHBsYW50aW5nJTIwdHJlZSUyMG5hdHVyZXxlbnwwfHx8fDE3NzYzMjM0NDB8MA&ixlib=rb-4.1.0&q=85";

function AnimatedSection({ children, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StatCounter({ value, label, icon: Icon, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = parseInt(value);
    const duration = 2000;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center" data-testid={`stat-${label.toLowerCase().replace(/\s+/g, '-')}`}>
      <Icon size={36} weight="duotone" className="mx-auto mb-3 text-[#C8553D]" />
      <p className="text-4xl sm:text-5xl font-bold text-[#254030]" style={{ fontFamily: "'Playfair Display', serif" }}>
        {count}{suffix}
      </p>
      <p className="text-sm font-medium text-[#5C6B61] mt-1 uppercase tracking-wider">{label}</p>
    </div>
  );
}

const ACADEMIC_STREAMS = {
  highschool: {
    title: "High School (SSC)",
    desc: "Our High School division follows the SSC board curriculum with a strong emphasis on fundamentals. Students develop critical thinking, problem-solving skills, and a deep understanding of core subjects including Mathematics, Science, Languages, and Social Studies.",
    features: ["SSC Board Curriculum", "Science & Math Labs", "Language Proficiency", "Social Studies"]
  },
  arts: {
    title: "Arts Stream",
    desc: "The Arts stream nurtures creative and analytical thinkers. Students explore Literature, History, Political Science, Geography, and Psychology, developing a well-rounded perspective on the world.",
    features: ["Literature", "History & Political Science", "Psychology", "Geography"]
  },
  commerce: {
    title: "Commerce Stream",
    desc: "Our Commerce stream equips students with financial literacy and business acumen. With courses in Accountancy, Economics, Business Studies, and Banking, students are prepared for careers in finance and business.",
    features: ["Accountancy", "Economics", "Business Studies", "Banking (Vocational)"]
  },
  science: {
    title: "Science Stream",
    desc: "The Science stream offers rigorous training in Physics, Chemistry, Mathematics, and Biology. Our well-equipped labs provide hands-on experience, preparing students for engineering, medicine, and research.",
    features: ["Physics & Chemistry", "Mathematics", "Biology", "Computer Science (Vocational)"]
  }
};

export default function LandingPage() {
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [galleryItems, setGalleryItems] = useState([]);
  const [birthdays, setBirthdays] = useState([]);
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [contactLoading, setContactLoading] = useState(false);

  useEffect(() => {
    api.get("/announcements").then(r => setAnnouncements(r.data)).catch(() => {});
    api.get("/events").then(r => setEvents(r.data)).catch(() => {});
    api.get("/gallery").then(r => setGalleryItems(r.data)).catch(() => {});
    api.get("/birthdays/today").then(r => setBirthdays(r.data.birthdays || [])).catch(() => {});
  }, []);

  const handleContact = async (e) => {
    e.preventDefault();
    setContactLoading(true);
    try {
      await api.post("/contact", contactForm);
      toast.success("Message sent successfully!");
      setContactForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      toast.error("Failed to send message. Please try again.");
    } finally {
      setContactLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6]" data-testid="landing-page">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] flex items-center" data-testid="hero-section">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Campus" className="w-full h-full object-cover" />
          <div className="hero-gradient absolute inset-0" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8553D] mb-4 bg-white/90 inline-block px-3 py-1 rounded-full">
              Established Since 2000
            </p>
            <h1
              className="text-4xl sm:text-5xl lg:text-7xl tracking-tighter leading-none font-semibold text-white mb-6 max-w-3xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
              data-testid="hero-heading"
            >
              Defining Education. Shaping Futures.
            </h1>
            <p className="text-base sm:text-lg text-white/90 mb-8 max-w-xl leading-relaxed">
              S.R.T. Vidyamandir High School & Junior College aims to bring each student
              to their individual maximum academic potential.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/admissions">
                <Button
                  className="rounded-full bg-[#C8553D] hover:bg-[#b04832] text-white px-8 py-3 text-base h-auto"
                  data-testid="hero-apply-btn"
                >
                  Apply Now <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>
              <button
                onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                className="rounded-full border-2 border-white/80 text-white px-8 py-3 text-base hover:bg-white/10 transition-colors"
                data-testid="hero-explore-btn"
              >
                Explore More
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-ribbon py-3" data-testid="marquee-section">
        <Marquee speed={40} gradient={false}>
          <span className="mx-12 text-lg">
            <Star size={16} weight="fill" className="inline mr-2 text-[#C8553D]" />
            Admissions Open 2025-26
          </span>
          <span className="mx-12 text-lg">
            <Sparkle size={16} weight="fill" className="inline mr-2 text-[#C8553D]" />
            1000+ Students
          </span>
          <span className="mx-12 text-lg">
            <Trophy size={16} weight="fill" className="inline mr-2 text-[#C8553D]" />
            95% Result
          </span>
          <span className="mx-12 text-lg">
            <GraduationCap size={16} weight="fill" className="inline mr-2 text-[#C8553D]" />
            50+ Experienced Staff
          </span>
          {announcements.map((a) => (
            <span key={a.id} className="mx-12 text-lg">
              <Star size={16} weight="fill" className="inline mr-2 text-[#C8553D]" />
              {a.title}
            </span>
          ))}
        </Marquee>
      </div>

      <section id="birthdays" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" data-testid="birthdays-section">
        <AnimatedSection>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8553D] mb-3">Student Celebrations</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-[#1D2A24] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Today&apos;s Birthdays
          </h2>
          <p className="text-base text-[#5C6B61] max-w-2xl mb-8">
            Celebrate the students who are turning another year older today. This list stays up to date from the student roster managed by the admin team.
          </p>
          {birthdays.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#DCD7CE] bg-white p-10 text-center">
              <p className="text-lg font-semibold text-[#1D2A24]">No birthdays today</p>
              <p className="text-sm text-[#5C6B61] mt-2">Check back tomorrow for new birthday celebrations.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {birthdays.map((student) => (
                <div key={student.id || `${student.name}-${student.date_of_birth}`} className="rounded-[2rem] border border-[#DCD7CE] bg-white p-6 shadow-sm">
                  <p className="text-xl font-semibold text-[#1D2A24]">{student.name}</p>
                  <p className="text-sm text-[#5C6B61] mt-2">
                    {student.class_name || student.class || student.class_applying || student.section || "Student"}
                  </p>
                  <p className="mt-4 text-sm text-[#5C6B61]">Birthday: {student.date_of_birth}</p>
                </div>
              ))}
            </div>
          )}
        </AnimatedSection>
      </section>

      {/* About / Philosophy Bento Grid */}
      <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" data-testid="about-section">
        <AnimatedSection>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8553D] mb-3">About S.R.T.</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight font-medium text-[#1D2A24] mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Nurturing Minds, Building Character
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#5C6B61] max-w-2xl mb-12">
            The Founder of "Satyanarayan Ramnath Thakur Education Society" paved a new path in the
            development of education in Virar. We believe in growing and branching like a banyan tree.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
          <AnimatedSection className="col-span-12 lg:col-span-8">
            <div className="bento-card rounded-2xl overflow-hidden h-full">
              <div className="grid sm:grid-cols-2 h-full">
                <div className="p-8 sm:p-10 flex flex-col justify-center">
                  <BookOpen size={32} weight="duotone" className="text-[#254030] mb-4" />
                  <h3 className="text-2xl sm:text-3xl font-medium text-[#1D2A24] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Learn with the Best Teachers
                  </h3>
                  <p className="text-[#5C6B61] leading-relaxed">
                    We have the best of teachers who educate with a sole aim to provide all what it takes
                    for a better future of your kids. Our dedicated faculty ensures every student receives
                    personalized attention and guidance.
                  </p>
                </div>
                <div className="img-zoom h-64 sm:h-auto">
                  <img src={STUDENTS_IMG} alt="Students studying" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="col-span-12 sm:col-span-6 lg:col-span-4">
            <div className="bento-card rounded-2xl overflow-hidden h-full img-zoom">
              <img src={ART_IMG} alt="Art class" className="w-full h-48 object-cover" />
              <div className="p-6">
                <PaintBrush size={28} weight="duotone" className="text-[#C8553D] mb-3" />
                <h3 className="text-xl font-semibold text-[#1D2A24] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Defining Education with Art
                </h3>
                <p className="text-sm text-[#5C6B61]">
                  Let your kids discover the colors of life through Art.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="col-span-12 sm:col-span-6 lg:col-span-4">
            <div className="bento-card rounded-2xl overflow-hidden h-full img-zoom">
              <img src={SPORTS_IMG} alt="Sports" className="w-full h-48 object-cover" />
              <div className="p-6">
                <SoccerBall size={28} weight="duotone" className="text-[#C8553D] mb-3" />
                <h3 className="text-xl font-semibold text-[#1D2A24] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Playing with Purpose
                </h3>
                <p className="text-sm text-[#5C6B61]">
                  All work & no play makes Jack a dull boy. We implement teaching involving games and sports.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="col-span-12 lg:col-span-8">
            <div className="bento-card rounded-2xl overflow-hidden h-full">
              <div className="grid sm:grid-cols-2 h-full">
                <div className="img-zoom h-64 sm:h-auto order-2 sm:order-1">
                  <img src={CAMPUS_IMG} alt="Campus building" className="w-full h-full object-cover" />
                </div>
                <div className="p-8 sm:p-10 flex flex-col justify-center order-1 sm:order-2">
                  <TreeEvergreen size={32} weight="duotone" className="text-[#254030] mb-4" />
                  <h3 className="text-2xl sm:text-3xl font-medium text-[#1D2A24] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Recreation is Necessary
                  </h3>
                  <p className="text-[#5C6B61] leading-relaxed">
                    Understanding that recreation is an essential element for students to learn what can't be
                    found in books, we endeavor to indulge kids in every such possible activity. Special
                    coaching in cricket, football, volleyball, and karate.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 sm:py-20 bg-[#254030]" data-testid="stats-section">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12">
            <StatCounter value={1000} label="Students" icon={GraduationCap} suffix="+" />
            <StatCounter value={50} label="Staff" icon={Users} suffix="+" />
            <StatCounter value={95} label="Result" icon={ChartLineUp} suffix="%" />
          </div>
        </div>
      </section>

      {/* Academics */}
      <section id="academics" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" data-testid="academics-section">
        <AnimatedSection>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8553D] mb-3">Academics</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight font-medium text-[#1D2A24] mb-10"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Academic Programs
          </h2>
        </AnimatedSection>

        <Tabs defaultValue="highschool" className="w-full" data-testid="academic-tabs">
          <TabsList className="w-full flex flex-wrap justify-start gap-1 bg-transparent border-b border-[#DCD7CE] rounded-none p-0 h-auto">
            {Object.entries(ACADEMIC_STREAMS).map(([key, val]) => (
              <TabsTrigger
                key={key}
                value={key}
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#254030] data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-[#254030] px-4 py-3 text-sm font-medium text-[#5C6B61]"
                data-testid={`tab-${key}`}
              >
                {val.title.split(" ")[0]}
              </TabsTrigger>
            ))}
          </TabsList>
          {Object.entries(ACADEMIC_STREAMS).map(([key, val]) => (
            <TabsContent key={key} value={key} className="mt-8">
              <Card className="border-[#DCD7CE] shadow-none bg-white">
                <CardContent className="p-8 sm:p-10">
                  <h3 className="text-2xl sm:text-3xl font-medium text-[#1D2A24] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {val.title}
                  </h3>
                  <p className="text-[#5C6B61] leading-relaxed mb-6 max-w-2xl">{val.desc}</p>
                  <div className="flex flex-wrap gap-3">
                    {val.features.map((f) => (
                      <span key={f} className="px-4 py-2 rounded-full bg-[#EAE6DF] text-sm font-medium text-[#1D2A24]">
                        {f}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* Events */}
      <section id="events" className="py-16 sm:py-24 bg-[#EAE6DF]" data-testid="events-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8553D] mb-3">Activities & Events</p>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight font-medium text-[#1D2A24] mb-10"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Do Not Miss
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {events.length === 0 ? (
              <AnimatedSection>
                <div className="bento-card rounded-2xl overflow-hidden card-lift h-full p-8 text-center text-[#5C6B61]">
                  No events found. Please add events in the admin dashboard.
                </div>
              </AnimatedSection>
            ) : events.map((event, i) => (
              <AnimatedSection key={event.id || `${event.title}-${i}`}>
                <div className="bento-card rounded-2xl overflow-hidden card-lift h-full" data-testid={`event-card-${i}`}>
                  <div className="img-zoom h-52">
                    <img src={event.image_url || EVENT_IMG} alt={event.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C8553D]">{event.category || "General"}</span>
                    <h3 className="text-xl font-semibold text-[#1D2A24] mt-2 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {event.title}
                    </h3>
                    <p className="text-sm text-[#5C6B61] leading-relaxed">{event.description || event.desc || "No description available."}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" data-testid="gallery-section">
        <AnimatedSection>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8553D] mb-3">Gallery</p>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight font-medium text-[#1D2A24] mb-10"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Moments at S.R.T.
          </h2>
        </AnimatedSection>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryItems.length === 0 ? (
            <div className="col-span-2 md:col-span-3 lg:col-span-4 rounded-2xl bg-[#EAE6DF] p-10 text-center text-[#5C6B61]">
              No gallery images found. Please upload gallery images in the admin dashboard.
            </div>
          ) : galleryItems.map((item, i) => (
            <motion.div
              key={item.id || i}
              className="img-zoom rounded-2xl overflow-hidden aspect-square"
              whileHover={{ scale: 1.02 }}
              data-testid={`gallery-img-${i}`}
            >
              <img
                src={`${BACKEND_URL}/api/gallery/image/${item.id}`}
                alt={item.title || `Gallery ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 sm:py-24 bg-[#254030]" data-testid="contact-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8553D] mb-3">Contact Us</p>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight font-medium text-white mb-6"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Get in Touch
              </h2>
              <p className="text-white/70 leading-relaxed mb-10">
                Have a question about admissions or our programs? We'd love to hear from you.
              </p>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin size={24} weight="duotone" className="text-[#C8553D] mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium mb-1">Address</p>
                    <p className="text-white/70 text-sm">
                      Master Wadi, Kapol Niwas, Gopachar Pada,<br />
                      Vir Savarkar Marg, Virar (E), Pin-401305
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={24} weight="duotone" className="text-[#C8553D] mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium mb-1">Phone</p>
                    <a href="tel:+917030604665" className="text-white/70 text-sm hover:text-white transition-colors">
                      +91-7030604665
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <EnvelopeSimple size={24} weight="duotone" className="text-[#C8553D] mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-white font-medium mb-1">Email</p>
                    <a href="mailto:srtvidyamandir2000@gmail.com" className="text-white/70 text-sm hover:text-white transition-colors">
                      srtvidyamandir2000@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleContact} className="space-y-4" data-testid="contact-form">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  placeholder="Your Name"
                  value={contactForm.name}
                  onChange={(e) => setContactForm(p => ({ ...p, name: e.target.value }))}
                  required
                  className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-[#C8553D]"
                  data-testid="contact-name"
                />
                <Input
                  type="email"
                  placeholder="Email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm(p => ({ ...p, email: e.target.value }))}
                  required
                  className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-[#C8553D]"
                  data-testid="contact-email"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input
                  placeholder="Phone"
                  value={contactForm.phone}
                  onChange={(e) => setContactForm(p => ({ ...p, phone: e.target.value }))}
                  className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-[#C8553D]"
                  data-testid="contact-phone"
                />
                <Input
                  placeholder="Subject"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm(p => ({ ...p, subject: e.target.value }))}
                  required
                  className="h-12 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-[#C8553D]"
                  data-testid="contact-subject"
                />
              </div>
              <Textarea
                placeholder="Your Message"
                value={contactForm.message}
                onChange={(e) => setContactForm(p => ({ ...p, message: e.target.value }))}
                required
                rows={5}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-[#C8553D]"
                data-testid="contact-message"
              />
              <Button
                type="submit"
                disabled={contactLoading}
                className="rounded-full bg-[#C8553D] hover:bg-[#b04832] text-white px-8 py-3 h-auto text-base w-full sm:w-auto"
                data-testid="contact-submit-btn"
              >
                {contactLoading ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1D2A24] text-white py-12 px-4 sm:px-6 lg:px-8" data-testid="footer">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#254030] flex items-center justify-center">
                  <span className="text-white font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>SRT</span>
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ fontFamily: "'Playfair Display', serif" }}>S.R.T. Vidyamandir</p>
                  <p className="text-xs text-white/60">High School & Junior College</p>
                </div>
              </div>
              <p className="text-sm text-white/60 leading-relaxed">
                Established under the aegis of Late Shree Satyanarayan Ramnath Singh Trust.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: "'Playfair Display', serif" }}>Quick Links</h4>
              <div className="space-y-2">
                {["About", "Academics", "Events", "Gallery", "Contact"].map((l) => (
                  <button
                    key={l}
                    onClick={() => document.getElementById(l.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
                    className="block text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: "'Playfair Display', serif" }}>Important Links</h4>
              <div className="space-y-2">
                <Link to="/admissions" className="block text-sm text-white/60 hover:text-white transition-colors">Admissions</Link>
                <button className="block text-sm text-white/60 hover:text-white transition-colors">Documents Required</button>
                <button className="block text-sm text-white/60 hover:text-white transition-colors">Rules & Regulations</button>
                <button className="block text-sm text-white/60 hover:text-white transition-colors">Principal's Desk</button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: "'Playfair Display', serif" }}>Contact</h4>
              <div className="space-y-2 text-sm text-white/60">
                <p>Master Wadi, Kapol Niwas,<br />Gopachar Pada, Virar (E)</p>
                <p>+91-7030604665</p>
                <p>srtvidyamandir2000@gmail.com</p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-10 pt-6 text-center">
            <p className="text-xs text-white/40">&copy; {new Date().getFullYear()} S.R.T. Vidyamandir. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
