import { useEffect, useState } from "react";
import { PageContainer } from "../styles/main";
import {
  Intro,
  IntroContent,
  IntroShape,
  IntroText,
  Gallery,
  Slide,
} from "../styles/Home";

import { useLanguage } from "../LanguageContext";

function Home() {
  const { language } = useLanguage();
  const translations = require(`../translations/${language}.json`);

  const images = [
    "/images/gallery-image1.png",
    "/images/gallery-image2.jpg",
    "/images/gallery-image3.jpeg",
    "/images/gallery-image4.jpg",
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % images.length);
    }, 4000); // Change image every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  });

  return (
    <PageContainer backgroundImage="https://i.ibb.co/mNCm2TM/home-background.png">
      <Intro>
        <IntroContent>
          <IntroText>
            <pre>{translations.mission}</pre>
          </IntroText>
          <IntroText>
            <pre>{translations.vision}</pre>
          </IntroText>
        </IntroContent>
        <IntroShape src="/images/home-shape.png"></IntroShape>
      </Intro>
      <Gallery>
        {images.map((image, index) => (
          <Slide
            key={index}
            theme={{ imageUrl: image }}
            visible={index === currentSlide}
          />
        ))}
      </Gallery>
    </PageContainer>
  );
}

export default Home;
