import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Users, Target, Award, Lightbulb, Heart } from "lucide-react";
import ambedkarPortrait from "@/assets/ambedkar-portrait.jpg";

const features = [
  {
    icon: BookOpen,
    title: "Interactive Learning",
    description: "Learn through games, quizzes, and visual storytelling that makes complex concepts simple and fun."
  },
  {
    icon: Users,
    title: "Role Playing",
    description: "Step into different roles - be a judge, citizen, or lawmaker to understand perspectives."
  },
  {
    icon: Target,
    title: "Progressive Levels",
    description: "Start with basics and gradually advance to complex constitutional principles at your own pace."
  },
  {
    icon: Award,
    title: "Achievements",
    description: "Earn badges and certificates as you master different aspects of the Constitution."
  },
  {
    icon: Lightbulb,
    title: "Real-world Examples",
    description: "Connect constitutional principles to everyday situations kids can relate to."
  },
  {
    icon: Heart,
    title: "Built for Kids",
    description: "Designed specifically for young minds with age-appropriate content and engaging visuals."
  }
];

const stats = [
  { number: "395", label: "Articles to Explore", suffix: "" },
  { number: "12", label: "Interactive Games", suffix: "+" },
  { number: "1000", label: "Students Learning", suffix: "+" },
  { number: "50", label: "Quiz Questions", suffix: "+" }
];

const AboutSection = () => {
  return (
    <section id="learn" className="py-20 bg-gradient-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Why Learn the Constitution?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The Constitution is like the rulebook for our country! It tells us about our rights, 
            duties, and how our government works. Let's explore it together in a fun and exciting way!
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-6 bg-background/80 backdrop-blur-sm rounded-2xl shadow-lg"
            >
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                {stat.number}{stat.suffix}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Dr. Ambedkar Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="relative">
              <img 
                src={ambedkarPortrait} 
                alt="Dr. B.R. Ambedkar - Father of the Constitution" 
                className="w-full max-w-md mx-auto rounded-2xl shadow-constitution"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl" />
            </div>
            
            <div className="text-center lg:text-left space-y-4">
              <h3 className="text-2xl font-bold text-foreground">
                Meet Dr. B.R. Ambedkar
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Known as the "Father of the Indian Constitution," Dr. Ambedkar was a brilliant lawyer, 
                social reformer, and the chief architect of our Constitution. He made sure that every 
                citizen, regardless of their background, would have equal rights and opportunities.
              </p>
              <div className="bg-primary/10 p-4 rounded-lg border-l-4 border-primary">
                <p className="text-foreground font-medium italic">
                  "I measure the progress of a community by the degree of progress which women have achieved."
                </p>
                <p className="text-sm text-muted-foreground mt-2">- Dr. B.R. Ambedkar</p>
              </div>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">
                What Makes Our Platform Special?
              </h3>
            </div>
            
            <div className="grid gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="transition-all duration-200 hover:shadow-md hover:scale-102">
                      <CardHeader className="pb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-constitution rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-primary-foreground" />
                          </div>
                          <CardTitle className="text-lg">{feature.title}</CardTitle>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-base">
                          {feature.description}
                        </CardDescription>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Fun Fact Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-foreground mb-4">
            🌟 Fun Fact 🌟
          </h3>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            The Indian Constitution is the longest written constitution in the world! 
            It took 2 years, 11 months, and 18 days to complete. The original handwritten 
            copies are beautifully decorated and are kept safe in special helium-filled cases!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;