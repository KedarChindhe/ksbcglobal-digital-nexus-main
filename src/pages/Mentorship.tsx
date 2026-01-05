import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp, BarChart3, Bitcoin, CheckCircle, Clock, Users, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const mentorshipPrograms = [
  {
    icon: TrendingUp,
    title: "Stock Market Mastery",
    description: "Learn proven strategies for trading and investing in the stock market with expert guidance.",
    features: [
      "Technical & Fundamental Analysis",
      "Risk Management Strategies",
      "Portfolio Building",
      "Live Market Sessions",
      "1-on-1 Mentorship",
      "Lifetime Access to Resources",
    ],
    duration: "12 Weeks",
    sessions: "24 Live Sessions",
  },
  {
    icon: BarChart3,
    title: "Forex Trading Pro",
    description: "Master the world's largest financial market with comprehensive forex trading education.",
    features: [
      "Currency Pair Analysis",
      "Trading Psychology",
      "Advanced Charting",
      "Automated Trading Systems",
      "Weekly Strategy Reviews",
      "Private Trading Community",
    ],
    duration: "10 Weeks",
    sessions: "20 Live Sessions",
  },
  {
    icon: Bitcoin,
    title: "Crypto & DeFi Mastery",
    description: "Navigate the crypto landscape with confidence through expert cryptocurrency mentorship.",
    features: [
      "Blockchain Fundamentals",
      "DeFi Strategies",
      "NFT & Token Analysis",
      "Wallet & Security",
      "Market Cycle Analysis",
      "Exclusive Alpha Calls",
    ],
    duration: "8 Weeks",
    sessions: "16 Live Sessions",
  },
];

const benefits = [
  { icon: Users, title: "Expert Mentors", description: "Learn from professionals with proven track records" },
  { icon: Clock, title: "Flexible Schedule", description: "Sessions designed to fit your busy lifestyle" },
  { icon: TrendingUp, title: "Real Results", description: "Join hundreds of successful graduates" },
];

const Mentorship = () => {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="text-primary font-medium mb-4 block">Mentorship Programs</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Master the Markets with{" "}
              <span className="gradient-text">Expert Guidance</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive mentorship programs in stock market trading, forex, and cryptocurrency 
              designed to help you achieve financial independence.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <benefit.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <h3 className="font-display font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium mb-4 block">Programs</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold">
              Choose Your <span className="gradient-text">Path</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {mentorshipPrograms.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-card p-8 flex flex-col h-full group hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <program.icon className="w-7 h-7 text-primary" />
                </div>
                
                <h3 className="text-2xl font-display font-bold mb-3">{program.title}</h3>
                <p className="text-muted-foreground mb-6">{program.description}</p>
                
                <div className="flex gap-4 mb-6">
                  <div className="glass-card px-4 py-2 text-center flex-1">
                    <div className="text-sm text-muted-foreground">Duration</div>
                    <div className="font-semibold text-primary">{program.duration}</div>
                  </div>
                  <div className="glass-card px-4 py-2 text-center flex-1">
                    <div className="text-sm text-muted-foreground">Sessions</div>
                    <div className="font-semibold text-primary">{program.sessions}</div>
                  </div>
                </div>

                <div className="space-y-3 mb-8 flex-1">
                  {program.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button variant="hero" className="w-full" asChild>
                  <Link to="/contact">
                    Enroll Now
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12 md:p-16 text-center rounded-3xl glow-effect"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
              Start Your <span className="gradient-text">Trading Journey</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Ready to learn from the best? Book a free consultation to discuss 
              which program is right for you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Book Consultation
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <a href="tel:+918180956831">
                  <Phone className="w-5 h-5" />
                  +91 8180956831
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Mentorship;
