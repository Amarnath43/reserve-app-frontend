import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Clock, Users, Star, ChevronRight } from "lucide-react";
import heroImage from "../assets/hero-restaurant.jpg";
import { Header } from "../components/Header";

const features = [
  {
    icon: Calendar,
    title: "Easy Booking",
    description: "Reserve your table in just a few clicks with our intuitive booking system.",
  },
  {
    icon: Clock,
    title: "Flexible Times",
    description: "Choose from multiple time slots that suit your schedule.",
  },
  {
    icon: Users,
    title: "Any Party Size",
    description: "From intimate dinners to group celebrations, we have the perfect table.",
  },
  {
    icon: Star,
    title: "Premium Experience",
    description: "Enjoy exceptional service and unforgettable dining moments.",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const Home = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-50 selection:bg-amber-500/30">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Fine dining restaurant"
            className="w-full h-full object-cover scale-105"
          />
          {/* Multi-layered overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#0a0a0a]" />
          <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-500 text-xs font-bold tracking-[0.2em] uppercase mb-8 border border-amber-500/20 backdrop-blur-md">
              The Art of Fine Dining
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl lg:text-9xl font-serif mb-8 leading-[0.9] tracking-tight"
          >
            Reserve Your <br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-700 bg-clip-text text-transparent italic">
              Perfect Table
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light leading-relaxed"
          >
            Experience culinary excellence in an atmosphere of refined elegance. 
            Join us for an unforgettable journey through taste.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
          >
            <Link
              to="/register"
              className="group relative inline-flex items-center gap-2 px-10 py-5 rounded-full bg-amber-500 text-black font-bold overflow-hidden transition-all hover:pr-12 active:scale-95"
            >
              <span className="relative z-10">Reserve a Table</span>
              <ChevronRight className="relative z-10 w-5 h-5 transition-transform group-hover:translate-x-1" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>

            <Link 
              to="/login"
              className="px-10 py-5 rounded-full bg-white/5 text-white font-semibold border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all active:scale-95"
            >
              Sign In
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-amber-500 to-transparent" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative bg-[#0a0a0a]">
        <div className="container mx-auto px-6">
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="text-center mb-20"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-serif mb-6">
              Why Choose <span className="text-amber-500">Reserve</span>
            </motion.h2>
            <motion.div variants={fadeInUp} className="w-24 h-1 bg-amber-500 mx-auto mb-8 rounded-full" />
            <motion.p variants={fadeInUp} className="text-slate-500 text-lg max-w-xl mx-auto font-light">
              We orchestrate every detail of your dining experience, from the first click to the final course.
            </motion.p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10 }}
                className="group p-8 rounded-3xl bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 hover:border-amber-500/30 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-500/10 flex items-center justify-center mb-8 group-hover:bg-amber-500 group-hover:text-black transition-all duration-500">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-serif mb-4 group-hover:text-amber-500 transition-colors">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-light">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-black">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-serif text-2xl">
            Reserve<span className="text-amber-500">.</span>
          </div>
          <div className="text-sm text-slate-600">
            © 2026 Reserve Fine Dining. All rights reserved.
          </div>
          <div className="flex gap-8 text-xs uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-amber-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-amber-500 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;