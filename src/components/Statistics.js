import React, { useState, useEffect, useRef } from 'react';
import './Statistics.css';
import ScrollAnimation from './ScrollAnimation';

const Statistics = () => {
  const [counters, setCounters] = useState({
    customers: 0,
    projects: 0,
    experience: 0,
    satisfaction: 0
  });
  const hasAnimated = useRef(false);

  const stats = [
    {
      id: 1,
      number: 500,
      suffix: '+',
      label: 'Mutlu Müşteri',
      icon: '👥'
    },
    {
      id: 2,
      number: 1000,
      suffix: '+',
      label: 'Tamamlanan Proje',
      icon: '🚀'
    },
    {
      id: 3,
      number: 10,
      suffix: '+',
      label: 'Yıllık Deneyim',
      icon: '⭐'
    },
    {
      id: 4,
      number: 98,
      suffix: '%',
      label: 'Müşteri Memnuniyeti',
      icon: '💯'
    }
  ];

  useEffect(() => {
    if (hasAnimated.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            stats.forEach((stat) => {
              animateCounter(stat.id, stat.number);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('statistics');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const animateCounter = (id, target) => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      
      if (step >= steps) {
        current = target;
        clearInterval(timer);
      }

      const key = id === 1 ? 'customers' : id === 2 ? 'projects' : id === 3 ? 'experience' : 'satisfaction';
      setCounters((prev) => ({
        ...prev,
        [key]: Math.floor(current)
      }));
    }, duration / steps);
  };

  return (
    <section id="statistics" className="statistics">
      <div className="statistics-container">
        <ScrollAnimation animationType="fade-in-up">
          <button className="section-title-button">BAŞARILARIMIZ</button>
        </ScrollAnimation>
        <div className="statistics-grid">
          {stats.map((stat, index) => (
            <ScrollAnimation key={stat.id} animationType="fade-in-up" delay={index + 1}>
              <div className="stat-card">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">
                  {stat.id === 1 && counters.customers}
                  {stat.id === 2 && counters.projects}
                  {stat.id === 3 && counters.experience}
                  {stat.id === 4 && counters.satisfaction}
                  <span className="stat-suffix">{stat.suffix}</span>
                </div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-divider"></div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;

