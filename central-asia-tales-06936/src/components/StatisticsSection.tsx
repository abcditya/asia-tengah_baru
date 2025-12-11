import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import scholarBg from "@/assets/scholar-clouds.jpg";

const StatisticsSection = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const stats = [
    { number: 5, label: "Negara" },
    { number: 6, label: "Tokoh Besar" },
    { number: 1400, label: "Tahun Besar", suffix: "+" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section ref={sectionRef} className="py-20 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={scholarBg}
          alt="Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <StatCounter
              key={index}
              target={stat.number}
              label={stat.label}
              suffix={stat.suffix}
              delay={index * 0.15}
              shouldAnimate={hasAnimated}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface StatCounterProps {
  target: number;
  label: string;
  suffix?: string;
  delay: number;
  shouldAnimate: boolean;
}

const StatCounter = ({ target, label, suffix = "", delay, shouldAnimate }: StatCounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldAnimate) return;

    const duration = 2000;
    const startTime = Date.now() + delay * 1000;
    const timer = setInterval(() => {
      const now = Date.now();
      const elapsed = now - startTime;

      if (elapsed < 0) return;

      if (elapsed < duration) {
        const progress = elapsed / duration;
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(easeOut * target));
      } else {
        setCount(target);
        clearInterval(timer);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target, delay, shouldAnimate]);

  return (
    <Card
      className="text-center p-8 backdrop-blur-sm bg-card/80 border-2 transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-slide-up"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="text-6xl md:text-7xl font-bold text-foreground mb-3 font-cinzel">
        {count}
        {suffix}
      </div>
      <div className="text-lg font-semibold text-muted-foreground uppercase tracking-wide">
        {label}
      </div>
    </Card>
  );
};

export default StatisticsSection;
