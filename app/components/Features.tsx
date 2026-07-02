'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: '🎮',
    title: 'Advanced Matchmaking',
    description: 'AI-powered skill-based matching system to find the perfect teammates for your playstyle.',
  },
  {
    icon: '🏆',
    title: 'Ranked Tournaments',
    description: 'Compete in weekly tournaments with prizes, leaderboards, and exclusive rewards.',
  },
  {
    icon: '💬',
    title: 'Real-time Voice Chat',
    description: 'Crystal-clear voice communication with customizable channels and moderation tools.',
  },
  {
    icon: '🎁',
    title: 'Reward System',
    description: 'Earn points for achievements, wins, and community contributions. Redeem for exclusive items.',
  },
  {
    icon: '📊',
    title: 'Advanced Analytics',
    description: 'Track your performance with detailed stats, heatmaps, and personalized improvement suggestions.',
  },
  {
    icon: '🤝',
    title: 'Guild System',
    description: 'Create or join guilds, manage members, and compete in guild-wide events and tournaments.',
  },
];

export function Features() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.feature-title', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          markers: false,
        },
      });

      // Staggered card animations
      cardsRef.current.forEach((card, index) => {
        gsap.from(card, {
          opacity: 0,
          y: 50,
          duration: 0.8,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            markers: false,
          },
        });

        // Hover animation
        gsap.to(card, {
          y: -10,
          boxShadow: '0 20px 40px rgba(99, 102, 241, 0.3)',
          duration: 0.3,
          paused: true,
          overwrite: 'auto',
        });

        card.addEventListener('mouseenter', () => {
          gsap.to(card, { y: -10, duration: 0.3 });
        });

        card.addEventListener('mouseleave', () => {
          gsap.to(card, { y: 0, duration: 0.3 });
        });
      });
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section id="features" ref={containerRef} className="relative w-full py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="feature-title text-4xl sm:text-5xl font-bold mb-6">
            Packed with{' '}
            <span className="text-gradient">Powerful Features</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Everything you need to connect, compete, and dominate in the gaming world.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) cardsRef.current[index] = el;
              }}
              className="p-6 bg-gradient-to-br from-muted/30 to-muted/10 border border-primary/10 rounded-xl hover:border-primary/30 transition-all duration-300 cursor-pointer"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-foreground/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
