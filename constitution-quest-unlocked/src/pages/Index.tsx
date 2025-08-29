import Navigation from "@/components/Navigation";
import Hero3D from "@/components/Hero3D";
import AboutSection from "@/components/AboutSection";
import ArticlesTree from "@/components/ArticlesTree";
import GameModes from "@/components/GameModes";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero3D />
      <AboutSection />
      <ArticlesTree />
      <GameModes />
    </div>
  );
};

export default Index;