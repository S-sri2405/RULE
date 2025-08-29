import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Text3D, Center, Float } from "@react-three/drei";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookOpen, Play, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-constitution.jpg";

function FloatingBook() {
  const bookRef = useRef<any>();
  
  useFrame((state) => {
    if (bookRef.current) {
      bookRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      bookRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
      <group ref={bookRef}>
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[2, 1.5, 0.3]} />
          <meshStandardMaterial color="#D4AF37" metalness={0.8} roughness={0.2} />
        </mesh>
        
        {/* Book pages */}
        <mesh position={[0, 0, 0.16]} castShadow>
          <boxGeometry args={[1.9, 1.4, 0.2]} />
          <meshStandardMaterial color="#FFF8DC" />
        </mesh>
        
        {/* Constitution text as 3D plane */}
        <mesh position={[0, 0, 0.3]} castShadow>
          <planeGeometry args={[1.5, 0.3]} />
          <meshStandardMaterial color="#8B4513" transparent opacity={0.9} />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingArticles() {
  const articles = ["Art. 14", "Art. 19", "Art. 21", "Art. 25", "Art. 32"];
  
  return (
    <group>
      {articles.map((article, index) => (
        <Float key={article} speed={3 + index * 0.5} rotationIntensity={0.2} floatIntensity={0.3}>
          <group position={[
            Math.cos(index * 1.2) * 3,
            Math.sin(index * 0.8) * 1.5,
            Math.sin(index * 0.7) * 2
          ]}>
            <mesh castShadow>
              <planeGeometry args={[0.8, 0.6]} />
              <meshStandardMaterial color="#FFE4B5" opacity={0.9} transparent />
            </mesh>
            <mesh position={[0, 0, 0.01]} castShadow>
              <planeGeometry args={[0.6, 0.2]} />
              <meshStandardMaterial color="#8B4513" transparent opacity={0.8} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

const Hero3D = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* 3D Scene */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 60 }} shadows>
          <ambientLight intensity={0.6} />
          <directionalLight 
            position={[10, 10, 5]} 
            intensity={1.2} 
            castShadow 
            shadow-mapSize-width={2048} 
            shadow-mapSize-height={2048}
          />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#FFD700" />
          
          <FloatingBook />
          <FloatingArticles />
          
          <OrbitControls 
            enableZoom={false} 
            enablePan={false} 
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center justify-center space-x-2 mb-4"
            >
              <Sparkles className="w-8 h-8 text-primary animate-glow" />
              <span className="text-sm uppercase tracking-wider text-muted-foreground font-semibold">
                Learn • Play • Explore
              </span>
              <Sparkles className="w-8 h-8 text-primary animate-glow" />
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-foreground leading-tight">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="block bg-gradient-constitution bg-clip-text text-transparent"
              >
                Discover the
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="block text-foreground"
              >
                Constitution
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="block text-accent"
              >
                Through Play!
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              Embark on an exciting journey to learn India's Constitution through interactive games, 
              quizzes, and role-playing adventures designed specially for young minds!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 pt-6"
            >
              <Button 
                variant="hero" 
                size="lg"
                className="text-lg px-8 py-6 animate-float"
                onClick={() => setIsPlaying(true)}
              >
                <Play className="w-6 h-6 mr-2" />
                Start Your Journey
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="text-lg px-8 py-6 bg-background/80 backdrop-blur-sm"
              >
                <BookOpen className="w-6 h-6 mr-2" />
                Explore Articles
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="pt-8 text-sm text-muted-foreground"
            >
              <p>Join thousands of young learners discovering their rights and duties</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-16 h-16 bg-accent/10 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-secondary/10 rounded-full animate-float" style={{ animationDelay: '2s' }} />
      </div>
    </div>
  );
};

export default Hero3D;