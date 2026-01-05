import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Code, 
  Smartphone, 
  Settings, 
  Palette, 
  Bot, 
  Cpu, 
  Zap, 
  CheckCircle,
  Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    id: "web",
    icon: Code,
    title: "Web Development",
    description: "Custom websites and web applications built with cutting-edge technology for exceptional user experiences.",
    features: [
      "Custom Website Development",
      "E-commerce Solutions",
      "Progressive Web Apps (PWA)",
      "CMS Development",
      "API Development & Integration",
      "Performance Optimization",
    ],
    color: "primary",
  },
  {
    id: "app",
    icon: Smartphone,
    title: "App Development",
    description: "Native and cross-platform mobile applications designed for iOS and Android with seamless functionality.",
    features: [
      "iOS App Development",
      "Android App Development",
      "Cross-platform Development",
      "App UI/UX Design",
      "App Store Optimization",
      "Push Notifications & Analytics",
    ],
    color: "accent",
  },
  {
    id: "maintenance",
    icon: Settings,
    title: "App Maintenance",
    description: "Continuous support, updates, and optimization to keep your applications running at peak performance.",
    features: [
      "24/7 Monitoring",
      "Bug Fixes & Updates",
      "Security Patches",
      "Performance Tuning",
      "Feature Enhancements",
      "Technical Support",
    ],
    color: "primary",
  },
  {
    id: "design",
    icon: Palette,
    title: "Design Templates",
    description: "Premium UI/UX design templates and custom design solutions for rapid, beautiful development.",
    features: [
      "Custom UI/UX Design",
      "Design System Creation",
      "Responsive Templates",
      "Brand Identity Design",
      "Prototype Development",
      "Design Consulting",
    ],
    color: "accent",
  },
  {
    id: "ai",
    icon: Bot,
    title: "AI Chatbots",
    description: "Intelligent conversational AI solutions that engage customers and automate support around the clock.",
    features: [
      "Custom Chatbot Development",
      "Natural Language Processing",
      "Multi-platform Integration",
      "Lead Generation Bots",
      "Customer Support Automation",
      "Analytics & Insights",
    ],
    color: "primary",
  },
  {
    id: "agents",
    icon: Cpu,
    title: "AI Agents",
    description: "Advanced AI agents that can perform complex tasks, make decisions, and integrate with your systems.",
    features: [
      "Autonomous AI Agents",
      "Task Automation",
      "Decision Making Systems",
      "Multi-system Integration",
      "Real-time Data Processing",
      "Custom AI Solutions",
    ],
    color: "accent",
  },
  {
    id: "automation",
    icon: Zap,
    title: "Business Automation",
    description: "Streamline your operations with intelligent automation solutions that save time and reduce costs.",
    features: [
      "Workflow Automation",
      "Process Optimization",
      "CRM Integration",
      "Email Automation",
      "Report Generation",
      "Custom Integrations",
    ],
    color: "primary",
  },
];

const Services = () => {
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
            <span className="text-primary font-medium mb-4 block">Our Services</span>
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Comprehensive <span className="gradient-text">Digital Solutions</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From web and app development to AI-powered automation, we offer end-to-end 
              solutions to transform your business for the digital age.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                    service.color === "accent" ? "bg-accent/10" : "bg-primary/10"
                  }`}>
                    <service.icon className={`w-8 h-8 ${
                      service.color === "accent" ? "text-accent" : "text-primary"
                    }`} />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-8">
                    {service.description}
                  </p>
                  <Button variant="hero" asChild>
                    <Link to="/contact">
                      Get Quote
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </Button>
                </div>

                <div className={`glass-card p-8 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h3 className="text-lg font-semibold mb-6">What's Included</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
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
              Ready to <span className="gradient-text">Get Started?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss your project requirements and create a custom solution 
              that drives results for your business.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/contact">
                  Start Your Project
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

export default Services;
