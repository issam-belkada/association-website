import React, { useEffect, useState } from 'react';
import newsData from '../../data/news.json';
import Styles from './News.module.css';

function News() {
  const newsItems = newsData.slice(0, 2);
  const [images, setImages] = useState({});

  useEffect(() => {
    const loadImages = async () => {
      const loadedImages = {};
      for (const news of newsItems) {
        try {
          const image = await import(`../../assets/${news.image}`);
          loadedImages[news.image] = image.default;
        } catch (error) {
          console.error(`Failed to load image: ${news.image}`, error);
        }
      }
      setImages(loadedImages);
    };

    loadImages();
  }, [newsItems]);

  return (
    <section className={Styles.news} id='news'>
      <h1 className={Styles.sectiontitle}>Latest News</h1>
      <div className={Styles.articles}>
        {newsItems.map((news) => (
          <div key={news.id} className={Styles.article}>
            <img src={images[news.image]} alt={news.title} className={Styles.newsimg} />
            <h2 className={Styles.title}>{news.title}</h2>
            <p className={Styles.meta}>{news.date} | {news.author} | {news.comments}</p>
            <p className={Styles.content}>{news.content}</p>
          </div>
        ))}
      </div>
      <button className={Styles.loadmorebtn}>
        <a href='/allNews'>Load All News</a>
      </button>
    </section>
  );
}

export default News;