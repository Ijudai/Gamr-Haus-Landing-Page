'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'Is GamrHaus free to play?',
    answer: 'Yes! GamrHaus is completely free to play. We offer optional premium features and cosmetic items to enhance your experience.',
  },
  {
    question: 'What games does GamrHaus support?',
    answer: 'We support all major competitive titles including League of Legends, Valorant, CS2, Dota 2, Apex Legends, and many more.',
  },
  {
    question: 'How does the matchmaking system work?',
    answer: 'Our AI-powered matchmaking considers your skill level, preferred roles, play style, and language preferences to find perfect teammates.',
  },
  {
    question: 'Can I create a private guild?',
    answer: 'Absolutely! You can create private guilds with custom settings, roles, and tournament rules. Invite your friends and build your gaming dynasty.',
  },
  {
    question: 'How are tournaments structured?',
    answer: 'We offer weekly ranked tournaments, seasonal championships, and special events with varying prize pools from cosmetics to cash rewards.',
  },
  {
    question: 'How do I report toxic players?',
    answer: 'We have a comprehensive moderation system. Report directly from player profiles or match history. Our team reviews and takes action within 24 hours.',
  },
];

export function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);
  const answersRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.faq-title', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          markers: false,
        },
      });

      itemsRef.current.forEach((item, index) => {
        gsap.from(item, {
          opacity: 0,
          y: 20,
          duration: 0.6,
          delay: index * 0.08,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 60%',
            markers: false,
          },
        });
      });
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  const toggleAccordion = (index: number) => {
    const isExpanded = expandedIndex === index;
    setExpandedIndex(isExpanded ? null : index);

    const answer = answersRef.current[index];
    if (answer) {
      if (!isExpanded) {
        gsap.to(answer, {
          height: 'auto',
          opacity: 1,
          duration: 0.4,
          ease: 'power2.out',
        });
      } else {
        gsap.to(answer, {
          height: 0,
          opacity: 0,
          duration: 0.4,
          ease: 'power2.in',
        });
      }
    }
  };

  return (
    <section
      id="faq"
      ref={containerRef}
      className="relative w-full py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="faq-title text-4xl sm:text-5xl font-bold mb-6">
            Frequently Asked
            <span className="text-gradient"> Questions</span>
          </h2>
          <p className="text-lg text-foreground/70">
            Everything you need to know about GamrHaus
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) itemsRef.current[index] = el;
              }}
              className="bg-gradient-to-br from-muted/20 to-muted/5 border border-primary/10 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-primary/5 transition-colors duration-300 text-left"
              >
                <span className="text-lg font-semibold text-foreground pr-4">{faq.question}</span>
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center transition-transform duration-300 ${
                    expandedIndex === index ? 'rotate-180' : ''
                  }`}
                >
                  <svg
                    className="w-4 h-4 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 14l-7 7m0 0l-7-7m7 7V3"
                    />
                  </svg>
                </div>
              </button>

              <div
                ref={(el) => {
                  if (el) answersRef.current[index] = el;
                }}
                className="px-6 overflow-hidden h-0"
                style={{ opacity: 0 }}
              >
                <p className="pb-4 text-foreground/70">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional support CTA */}
        <div className="mt-12 p-8 bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-xl text-center">
          <h3 className="text-xl font-bold mb-2">Didn&apos;t find what you&apos;re looking for?</h3>
          <p className="text-foreground/70 mb-4">
            Our support team is here to help. Reach out to us anytime.
          </p>
          <button className="px-6 py-2 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-all duration-300">
            Contact Support
          </button>
        </div>
      </div>
    </section>
  );
}
