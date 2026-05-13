import React from 'react';
import EventsItem from './EventsItem';
import styles from './Events.module.css';


import img1 from '../img/Rectangle 8.jpg';
import img2 from '../img/Rectangle 8 (1).jpg';
import img3 from '../img/Rectangle 8 (3).jpg'; 
import img4 from '../img/Rectangle 8 (5).jpg'; 
import img5 from '../img/Rectangle 8 (2).jpg'; 
import img6 from '../img/Rectangle 8 (4).jpg';


const Events = () => {
const events = [
    {
      id: 1,
      image: img1,
      date: "2 января 2020 г. – 7 января 2020 г.",
      title: "ЭКСПО ЕЛКА",
      description: "Парк интерактивных развлечений"
    },
    {
      id: 2,
      image: img2,
      date: "5 февраля 2020 г. – 9 февраля 2020 г.",
      title: "Junwex Петербург",
      description: "Выставка ювелирных изделий"
    },
    {
      id: 3,
      image: img3,
      date: "7 февраля 2020 г. – 9 февраля 2020 г.",
      title: "Невский ларец",
      description: "Выставка-ярмарка народных промыслов и ремесел"
    },
    {
      id: 4,
      image: img4,
      date: "14 февраля 2020 г. – 23 февраля 2020 г.",
      title: "ПОНАЕХАЛИ!",
      description: "Специализированная арт-ярмарка"
    },
    {
      id: 5,
      image: img5,
      date: "18 февраля 2020 г. – 21 февраля 2020 г.",
      title: "VET.CAMP",
      description: "Конференция для ветеринарных врачей"
    },
    {
      id: 6,
      image: img6,
      date: "26 февраля 2020 г. – 28 февраля 2020 г.",
      title: "ExpoHoReCa",
      description: "Специализированная выставка"
    }
  ];

  return (
    <section className={styles.eventsSection}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.mainTitle}>Текущие и будущие мероприятия</h2>
          <a href="#" className={styles.allEvents}>Все мероприятия →</a>
        </div>
        
        <div className={styles.grid}>
          {events.map((event) => (
            <EventsItem 
              key={event.id}
              image={event.image}
              date={event.date}
              title={event.title}
              description={event.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;