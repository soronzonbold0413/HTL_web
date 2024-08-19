import { useEffect, useState } from "react";
import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";

import { PageContainer } from "../styles/main";
import {
  Intro,
  IntroContent,
  IntroShape,
  IntroText,
  Gallery,
  ImageSlide,
  ContentContainer,
  SlideContent,
  SlideImage,
  SlideText,
} from "../styles/Home";

import { useLanguage } from "../LanguageContext";

function Home() {
  const { language } = useLanguage();
  const translations = require(`../translations/${language}.json`);

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % images.length);
    }, 4000); // Change image every 3 seconds

    return () => clearInterval(interval); // Cleanup interval on component unmount
  });

  const images = [
    "/images/home/gallery-image1.png",
    "/images/home/gallery-image2.jpg",
    "/images/home/gallery-image3.jpeg",
    "/images/home/gallery-image4.jpg",
  ];

  const slideImages = [
    {
      url: "/images/home/slideshow-image.png",
      alt: "Slide 1",
    },
    {
      url: "/images/home/slideshow-image.png",
      alt: "Slide 2",
    },
    {
      url: "/images/home/slideshow-image.png",
      alt: "Slide 3",
    },
  ];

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
        <IntroShape src="/images/home/home-shape.png"></IntroShape>
      </Intro>
      <Gallery>
        {images.map((image, index) => (
          <ImageSlide
            key={index}
            theme={{ imageUrl: image }}
            visible={index === currentSlide}
          />
        ))}
      </Gallery>
      <ContentContainer>
        <Slide>
          {slideImages.map((slideImage, index) => (
            <SlideContent key={index}>
              <SlideImage src={slideImage.url} alt={slideImage.alt} />
              <SlideText>
                <div>
                  <pre>{translations.home.highlight[index].title}</pre>
                  <pre>{translations.home.highlight[index].description}</pre>
                </div>
                <button>{translations.home.highlight[index].button}</button>
              </SlideText>
            </SlideContent>
          ))}
        </Slide>
      </ContentContainer>
      {/* <ContentContainer>
        <SlideContent>
          <SlideImage src="/images/home/product-image1.png" />
          <SlideText>
            <div>
              <pre>УХААЛАГ ХУДАГ</pre>
              <pre>
                Ухаалаг худаг төсөл нь нийслэлийн болон орон нутгийн гэр
                хорооллын иргэдэд цэвэр ундны усны түгээлтийг хэрэгцээндээ
                нийцүүлэн цагийн хязгаарлалтгүй, хүртээмжтэйгээр, технологийн
                хялбар шийдэл ашиглан хэрэглэх бололцоог хангасан.
              </pre>
              <pre>Одоогийн байдлаар Монгол улсын хэмжээнд нийт 500 орчим ус түгээх
              худгийг “Эйч Ти Эл” ХХК УХААЛАГ ХУДАГ - НЭГДСЭН СИСТЕМД холбогдсон
              байна.</pre>
            </div>
          </SlideText>
        </SlideContent>
      </ContentContainer> */}
    </PageContainer>
  );
}

export default Home;
