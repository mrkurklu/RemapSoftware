import React from 'react';
import './AboutUs.css';
import ScrollAnimation from './ScrollAnimation';

const AboutUs = () => {
  const quote = "Now that your eyes are open, make the sun jealous with your burning passion to start the day. Make the sun jealous or stay in bed.";
  const author = "MALAK EL HALABI";

  const cards = [
    {
      id: 1,
      image: '/2.png',
      quote: quote,
      author: author,
      imagePosition: 'bottom'
    },
    {
      id: 2,
      image: '/3.png',
      quote: quote,
      author: author,
      imagePosition: 'top'
    },
    {
      id: 3,
      image: '/4.png',
      quote: quote,
      author: author,
      imagePosition: 'bottom'
    }
  ];

  return (
    <section id="about-us" className="about-us">
      <div className="about-us-container">
        <ScrollAnimation animationType="fade-in-up">
          <button className="section-title-button">HAKKIMIZDA</button>
        </ScrollAnimation>
        <div className="about-cards">
          {cards.map((card, index) => (
            <ScrollAnimation key={card.id} animationType="fade-in-up" delay={index + 1}>
              <div className="about-card">
                {card.imagePosition === 'top' ? (
                  <>
                    <div className="card-image-container">
                      <img src={card.image} alt={`About ${card.id}`} className="card-image" />
                    </div>
                    <div className="card-content">
                      <p className="card-quote">"{card.quote}"</p>
                      <p className="card-author">{card.author}</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="card-content">
                      <p className="card-quote">"{card.quote}"</p>
                      <p className="card-author">{card.author}</p>
                    </div>
                    <div className="card-image-container">
                      <img src={card.image} alt={`About ${card.id}`} className="card-image" />
                    </div>
                  </>
                )}
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutUs;


