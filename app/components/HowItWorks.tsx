'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    title: 'Create Your Profile',
    description: 'Sign up and set your gaming preferences, favorite games, and skill level.',
  },
  {
    number: '02',
    title: 'Find Your Squad',
    description: 'Use our AI matchmaker to find compatible teammates and friends.',
  },
  {
    number: '03',
    title: 'Compete & Climb',
    description: 'Join tournaments, climb leaderboards, and earn exclusive rewards.',
  },
  {
    number: '04',
    title: 'Build Your Legacy',
    description: 'Create a guild, lead your team to glory, and become a gaming legend.',
  },
];

export function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.how-title', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          markers: false,
        },
      });

      // Animate steps with timeline
      stepsRef.current.forEach((step, index) => {
        gsap.from(step, {
          opacity: 0,
          x: index % 2 === 0 ? -50 : 50,
          duration: 0.8,
          delay: index * 0.15,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            markers: false,
          },
        });
      });

      // Draw line animation
      const lines = containerRef.current.querySelectorAll('.step-line');
      lines.forEach((line: Element, index: number) => {
        if (index < lines.length - 1) {
          gsap.fromTo(
            line,
            { scaleY: 0 },
            {
              scaleY: 1,
              duration: 0.6,
              delay: index * 0.15 + 0.3,
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 60%',
                markers: false,
              },
              transformOrigin: 'top',
            }
          );
        }
      });
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      className="relative w-full py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="how-title text-4xl sm:text-5xl font-bold mb-6">
            How <span className="text-gradient">GamrHaus</span> Works
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Get started in minutes and begin your competitive gaming journey.
          </p>
        </div>

        {/* Desktop timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary to-secondary transform -translate-x-1/2" />

            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  {/* Step line connector */}
                  <div className="step-line absolute left-1/2 top-0 w-1 h-12 bg-gradient-to-b from-primary to-secondary transform -translate-x-1/2 -translate-y-12 origin-top" />

                  <div
                    ref={(el) => {
                      if (el) stepsRef.current[index] = el;
                    }}
                    className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    {/* Content */}
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12' : 'pl-12'}`}>
                      <div className="p-6 bg-gradient-to-br from-muted/30 to-muted/10 border border-primary/10 rounded-xl">
                        <div className="text-sm text-primary font-semibold mb-2">STEP {step.number}</div>
                        <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                        <p className="text-foreground/70">{step.description}</p>
                      </div>
                    </div>

                    {/* Center circle */}
                    <div className="w-1/2 flex justify-center">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-lg border-4 border-background relative z-10">
                        {step.number.split('')[0]}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile timeline */}
        <div className="md:hidden space-y-8">
          {steps.map((step, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) stepsRef.current[index] = el;
              }}
              className="relative pl-16"
            >
              {/* Line connector */}
              <div className="absolute left-0 top-8 w-1 h-12 bg-gradient-to-b from-primary to-secondary" />

              {/* Circle */}
              <div className="absolute left-0 top-0 w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-sm border-4 border-background">
                {index + 1}
              </div>

              <div className="p-6 bg-gradient-to-br from-muted/30 to-muted/10 border border-primary/10 rounded-xl">
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-foreground/70">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
