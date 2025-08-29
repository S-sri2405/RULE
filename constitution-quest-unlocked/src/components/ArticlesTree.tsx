import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TreePine, ChevronRight, BookOpen, Shield, Scale, Users, Heart, Zap } from "lucide-react";
import constitutionTreeImage from "@/assets/constitution-tree.jpg";

interface Article {
  number: string;
  title: string;
  description: string;
  category: string;
  icon: any;
  color: string;
}

const constitutionParts = {
  "Fundamental Rights": {
    icon: Shield,
    color: "bg-blue-500",
    articles: [
      { number: "14", title: "Equality before Law", description: "Everyone is equal in the eyes of law", category: "equality", icon: Scale, color: "bg-blue-100" },
      { number: "19", title: "Freedom of Speech", description: "Right to express your thoughts freely", category: "freedom", icon: Zap, color: "bg-green-100" },
      { number: "21", title: "Right to Life", description: "Protection of life and personal liberty", category: "life", icon: Heart, color: "bg-red-100" },
      { number: "25", title: "Freedom of Religion", description: "Right to practice any religion", category: "religion", icon: Users, color: "bg-purple-100" },
      { number: "32", title: "Right to Constitution", description: "Right to approach courts for rights", category: "legal", icon: BookOpen, color: "bg-yellow-100" },
    ]
  },
  "Directive Principles": {
    icon: Users,
    color: "bg-green-500",
    articles: [
      { number: "39", title: "Equal Justice", description: "State shall secure adequate livelihood", category: "welfare", icon: Scale, color: "bg-green-100" },
      { number: "41", title: "Right to Work", description: "State shall secure right to work", category: "work", icon: Zap, color: "bg-blue-100" },
      { number: "45", title: "Free Education", description: "Free education for children", category: "education", icon: BookOpen, color: "bg-yellow-100" },
    ]
  },
  "Fundamental Duties": {
    icon: BookOpen,
    color: "bg-purple-500",
    articles: [
      { number: "51A", title: "Respect Constitution", description: "To abide by Constitution and respect flag", category: "duty", icon: Shield, color: "bg-purple-100" },
    ]
  }
};

const ArticlesTree = () => {
  const [selectedPart, setSelectedPart] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  return (
    <section id="articles" className="py-20 bg-gradient-hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <TreePine className="w-8 h-8 text-primary" />
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
              Constitution Tree
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore the structure of India's Constitution through our interactive tree. 
            Click on branches to discover articles and their meanings!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Tree Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-background to-muted/30 rounded-2xl p-8 shadow-constitution">
              <img 
                src={constitutionTreeImage} 
                alt="Constitution Tree Structure" 
                className="w-full h-auto rounded-lg mb-6"
              />
              
              {/* Interactive Tree Sections */}
              <div className="space-y-4">
                {Object.entries(constitutionParts).map(([partName, partData], index) => {
                  const Icon = partData.icon;
                  return (
                    <motion.div
                      key={partName}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Button
                        variant={selectedPart === partName ? "default" : "outline"}
                        className="w-full justify-between h-auto p-4 text-left"
                        onClick={() => setSelectedPart(selectedPart === partName ? null : partName)}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-10 h-10 ${partData.color} rounded-lg flex items-center justify-center`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="font-semibold">{partName}</div>
                            <div className="text-sm opacity-70">{partData.articles.length} Articles</div>
                          </div>
                        </div>
                        <ChevronRight className={`w-5 h-5 transition-transform ${selectedPart === partName ? 'rotate-90' : ''}`} />
                      </Button>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Articles Detail Panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <AnimatePresence mode="wait">
              {selectedPart ? (
                <motion.div
                  key={selectedPart}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-4"
                >
                  <h3 className="text-2xl font-bold text-foreground mb-6">{selectedPart}</h3>
                  
                  {constitutionParts[selectedPart as keyof typeof constitutionParts].articles.map((article, index) => {
                    const ArticleIcon = article.icon;
                    return (
                      <motion.div
                        key={article.number}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Card 
                          className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                            selectedArticle?.number === article.number ? 'ring-2 ring-primary' : ''
                          }`}
                          onClick={() => setSelectedArticle(article)}
                        >
                          <CardHeader className="pb-3">
                            <div className="flex items-center space-x-3">
                              <div className={`w-10 h-10 ${article.color} rounded-lg flex items-center justify-center`}>
                                <ArticleIcon className="w-5 h-5 text-gray-700" />
                              </div>
                              <div className="flex-1">
                                <CardTitle className="text-lg">
                                  Article {article.number}
                                </CardTitle>
                                <CardDescription>{article.title}</CardDescription>
                              </div>
                              <Badge variant="secondary" className="text-xs">
                                {article.category}
                              </Badge>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <p className="text-muted-foreground">{article.description}</p>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </motion.div>
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-12"
                >
                  <TreePine className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    Select a Part to Explore
                  </h3>
                  <p className="text-muted-foreground">
                    Click on any part of the Constitution tree to see its articles and learn more!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Article Detail Modal/Panel */}
            <AnimatePresence>
              {selectedArticle && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
                  onClick={() => setSelectedArticle(null)}
                >
                  <motion.div
                    onClick={(e) => e.stopPropagation()}
                    className="bg-background rounded-2xl p-8 max-w-md w-full shadow-2xl"
                  >
                    <div className="text-center space-y-4">
                      <div className={`w-16 h-16 ${selectedArticle.color} rounded-full flex items-center justify-center mx-auto`}>
                        <selectedArticle.icon className="w-8 h-8 text-gray-700" />
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">
                        Article {selectedArticle.number}
                      </h3>
                      <h4 className="text-lg text-muted-foreground">
                        {selectedArticle.title}
                      </h4>
                      <p className="text-foreground leading-relaxed">
                        {selectedArticle.description}
                      </p>
                      <div className="pt-4">
                        <Button variant="quiz" onClick={() => setSelectedArticle(null)}>
                          Take Quiz on This Article
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ArticlesTree;