import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Users, Trophy, BookOpen, Zap, Star, Target, Clock, Scale } from "lucide-react";

const gameModes = [
  {
    id: "quiz",
    title: "Constitution Quiz",
    description: "Test your knowledge with fun interactive quizzes",
    icon: Brain,
    color: "bg-blue-500",
    bgColor: "bg-blue-50",
    features: ["Multiple Choice", "True/False", "Fill in Blanks"],
    difficulty: "Easy to Hard",
    time: "5-15 min",
    players: "1 Player"
  },
  {
    id: "roleplay",
    title: "Role Simulation",
    description: "Step into the shoes of judges, citizens, and lawmakers",
    icon: Users,
    color: "bg-green-500",
    bgColor: "bg-green-50",
    features: ["Judge Simulator", "Citizen Scenarios", "Parliament Role"],
    difficulty: "Medium",
    time: "15-30 min",
    players: "1-4 Players"
  },
  {
    id: "adventure",
    title: "Constitution Adventure",
    description: "Embark on quests to discover constitutional principles",
    icon: Target,
    color: "bg-purple-500",
    bgColor: "bg-purple-50",
    features: ["Story Mode", "Missions", "Character Growth"],
    difficulty: "All Levels",
    time: "20-45 min",
    players: "1 Player"
  },
  {
    id: "challenge",
    title: "Daily Challenges",
    description: "Complete daily tasks and climb the leaderboard",
    icon: Trophy,
    color: "bg-orange-500",
    bgColor: "bg-orange-50",
    features: ["Daily Tasks", "Weekly Goals", "Achievements"],
    difficulty: "Variable",
    time: "10-20 min",
    players: "All Players"
  }
];

const achievements = [
  { icon: Star, title: "Constitution Expert", description: "Complete 50 quizzes" },
  { icon: Scale, title: "Justice Seeker", description: "Complete 10 court simulations" },
  { icon: BookOpen, title: "Article Master", description: "Learn all fundamental rights" },
  { icon: Trophy, title: "Champion", description: "Rank #1 on leaderboard" }
];

const GameModes = () => {
  return (
    <section id="games" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Trophy className="w-8 h-8 text-primary animate-glow" />
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
              Game Modes
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose your adventure! Multiple ways to learn and master the Constitution through engaging gameplay.
          </p>
        </motion.div>

        {/* Game Modes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          {gameModes.map((mode, index) => {
            const Icon = mode.icon;
            return (
              <motion.div
                key={mode.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`h-full transition-all duration-300 hover:shadow-constitution hover:scale-105 ${mode.bgColor} border-2 border-transparent hover:border-primary/20`}>
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-3">
                      <div className={`w-12 h-12 ${mode.color} rounded-xl flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{mode.title}</CardTitle>
                        <CardDescription className="text-base">{mode.description}</CardDescription>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {mode.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <Target className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className="text-xs text-muted-foreground">Difficulty</div>
                        <div className="font-medium">{mode.difficulty}</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className="text-xs text-muted-foreground">Duration</div>
                        <div className="font-medium">{mode.time}</div>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center justify-center mb-1">
                          <Users className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <div className="text-xs text-muted-foreground">Players</div>
                        <div className="font-medium">{mode.players}</div>
                      </div>
                    </div>
                    
                    <Button variant="game" className="w-full">
                      <Zap className="w-4 h-4 mr-2" />
                      Play Now
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-muted/30 to-background rounded-2xl p-8 shadow-golden"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">Unlock Achievements</h3>
            <p className="text-muted-foreground">
              Complete challenges and earn badges as you master the Constitution!
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <motion.div
                  key={achievement.title}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center space-y-3 p-4 rounded-xl bg-background/50 hover:bg-background/80 transition-all duration-200"
                >
                  <div className="w-16 h-16 bg-gradient-constitution rounded-full flex items-center justify-center mx-auto shadow-lg">
                    <Icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{achievement.title}</h4>
                    <p className="text-sm text-muted-foreground">{achievement.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GameModes;