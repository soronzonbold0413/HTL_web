import { useEffect, useState } from "react";
import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";

import { PageContainer, Button } from "../styles/main";
import {
  Intro,
  IntroContent,
  IntroShape,
  IntroText,
  Gallery,
  ImageSlide,
  ContentContainer,
  SlideContent,
  Image,
  SlideText,
  ProductText,
} from "../styles/Home";

import { useLanguage } from "../LanguageContext";

function Home() {
  const { language } = useLanguage();
  const translations = require(`../translations/${language}.json`);

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  });

  const images = [
    "/images/home/gallery-image1.png",
    "/images/home/gallery-image2.jpg",
    "/images/home/gallery-image3.jpg",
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

  const products = [
    {
      img: "/images/home/product-image1.png",
      logo: "/images/home/product-logo1.png",
      alt: "Product 1",
    },
    {
      img: "/images/home/product-image2.png",
      logo: "/images/home/product-logo2.png",
      alt: "Product 2",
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
              <Image isSlide src={slideImage.url} alt={slideImage.alt} />
              <SlideText>
                <div>
                  <pre>{translations.home.highlight[index].title}</pre>
                  <pre>{translations.home.highlight[index].description}</pre>
                </div>
                <Button margin="20px 0 0 0">{translations.home.highlight[index].button}</Button>
              </SlideText>
            </SlideContent>
          ))}
        </Slide>
      </ContentContainer>
      {products.map((product, index) => (
        <ContentContainer background={product.logo}>
          <SlideContent>
            <Image src={product.img} alt={product.alt} />
            <ProductText>
              <pre>{translations.home.product[index].title}</pre>
              <pre>{translations.home.product[index].description}</pre>
            </ProductText>
          </SlideContent>
        </ContentContainer>
      ))}
    </PageContainer>
  );
}

export default Home;
