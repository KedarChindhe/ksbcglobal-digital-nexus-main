import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Heart, CheckCircle, Users, Globe, Award, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import founderImg from "@/assets/founder.jpg";

const values = [
  {
    icon: Target,
    title: "Innovation First",
    description: "We stay ahead of technological trends to deliver cutting-edge solutions.",
  },
  {
    icon: Heart,
    title: "Client Success",
    description: "Your success is our success. We're committed to delivering measurable results.",
  },
  {
    icon: Users,
    title: "Collaborative Approach",
    description: "We work closely with you to understand and achieve your unique goals.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in everything we create and deliver.",
  },
];

const milestones = [
  { year: "2018", title: "Founded", description: "KSBCGLOBAL was established with a vision to transform businesses digitally." },
  { year: "2019", title: "AI Division Launch", description: "Expanded into AI chatbots and business automation solutions." },
  { year: "2021", title: "Global Expansion", description: "Started serving clients across 25+ countries worldwide." },
  { year: "2023", title: "Mentorship Program", description: "Launched comprehensive mentorship in trading and business." },
  { year: "2024", title: "500+ Projects", description: "Milestone of 500+ successfully delivered projects." },
];

const About = () => {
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
            <span className="text-primary font-medium mb-4 block">About Us</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Building the Future of{" "}
              <span className="gradient-text">Digital Business</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              KSBCGLOBAL is a founder-led digital growth platform combining technology, 
              AI, mentorship, and strategic consulting to help businesses thrive globally.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 md:p-12"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
                Our Vision
              </h2>
              <p className="text-muted-foreground text-lg">
                To become the world's leading digital growth partner, empowering businesses 
                of all sizes to harness the power of technology and innovation for 
                sustainable success in the digital era.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 md:p-12"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                <Rocket className="w-7 h-7 text-accent" />
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-4">
                Our Mission
              </h2>
              <p className="text-muted-foreground text-lg">
                To deliver exceptional digital solutions and mentorship that drive real 
                business results, fostering growth and innovation while building lasting 
                partnerships with our clients worldwide.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 hero-gradient opacity-50" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1"
            >
              <div className="glass-card p-3 inline-block rounded-3xl">
                <img
                  src={founderImg}
                  alt="Founder of KSBCGLOBAL"
                  className="rounded-2xl w-full max-w-lg mx-auto"
                />
              </div>
              <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-primary/20 blur-xl" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-accent/20 blur-xl" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <span className="text-primary font-medium mb-4 block">The Founder</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Vision, Leadership & <span className="gradient-text">Excellence</span>
              </h2>
              <p className="text-muted-foreground mb-6">
                As the driving force behind KSBCGLOBAL, our founder brings over a decade of 
                experience in technology, digital marketing, and financial markets. With a 
                unique blend of technical expertise and business acumen, they have built 
                KSBCGLOBAL into a trusted partner for businesses seeking digital transformation.
              </p>
              <p className="text-muted-foreground mb-8">
                Beyond technology, the founder is passionate about empowering others through 
                mentorship programs in stock market trading, forex, and cryptocurrency, helping 
                individuals achieve financial independence.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-4 text-center">
                  <div className="text-2xl font-bold gradient-text">10+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
                <div className="glass-card p-4 text-center">
                  <div className="text-2xl font-bold gradient-text">500+</div>
                  <div className="text-sm text-muted-foreground">Projects Led</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium mb-4 block">Our Values</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
              What Drives <span className="gradient-text">Us</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 text-center group hover:border-primary/50 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 mx-auto group-hover:bg-primary/20 transition-colors">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-lg font-display font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 relative">
        <div className="absolute inset-0 hero-gradient opacity-30" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium mb-4 block">Our Journey</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold">
              Key <span className="gradient-text">Milestones</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary font-bold font-display">
                    {milestone.year}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-4" />
                  )}
                </div>
                <div className="glass-card p-6 flex-1">
                  <h3 className="text-lg font-display font-semibold mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12 text-center rounded-3xl glow-effect"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Let's Build Something <span className="gradient-text">Great</span> Together
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Ready to transform your business? Get in touch and let's discuss how we can help.
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="/contact">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
