'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const communityStats = [
  { label: 'Active Gamers', value: '125K+' },
  { label: 'Tournaments Hosted', value: '500+' },
  { label: 'Guilds Created', value: '2.5K+' },
  { label: 'Total Prize Pool', value: '$2M+' },
];

export function Community() {
  const containerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.community-title', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          markers: false,
        },
      });

      // Animate stats with counter effect
      statsRef.current.forEach((stat, index) => {
        gsap.from(stat, {
          opacity: 0,
          scale: 0.8,
          duration: 0.6,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            markers: false,
          },
        });

        // Counter animation
        const valueElement = stat.querySelector('.stat-value');
        if (valueElement) {
          const targetText = valueElement.textContent;
          const match = targetText?.match(/(\d+)/);
          if (match) {
            const targetValue = parseInt(match[1]);
            gsap.from(
              { value: 0 },
              {
                value: targetValue,
                duration: 2,
                delay: index * 0.1 + 0.3,
                scrollTrigger: {
                  trigger: containerRef.current,
                  start: 'top 60%',
                  markers: false,
                },
                onUpdate: function () {
                  valueElement.textContent = Math.floor(this.targets()[0].value).toLocaleString() + targetText?.match(/[A-Z+]+$/)?.[0];
                },
              }
            );
          }
        }
      });
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="community"
      ref={containerRef}
      className="relative w-full py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="community-title text-4xl sm:text-5xl font-bold mb-6">
            Join Our Thriving{' '}
            <span className="text-gradient">Gaming Community</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Be part of the fastest-growing competitive gaming platform with players from around the world.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {communityStats.map((stat, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) statsRef.current[index] = el;
              }}
              className="p-8 bg-gradient-to-br from-muted/20 to-muted/5 border border-primary/10 rounded-xl text-center hover:border-primary/30 transition-all duration-300"
            >
              <div className="stat-value text-4xl sm:text-5xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-foreground/70">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 p-12 bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl text-center">
          <h3 className="text-3xl font-bold mb-4">Ready to Join the Community?</h3>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            Sign up today and start your journey to becoming a gaming legend. Connect with millions of
            gamers and compete for glory.
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white text-lg font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105">
            Join the Waitlist
          </button>
        </div>
      </div>
    </section>
  );
}
