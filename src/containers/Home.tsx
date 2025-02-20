import { useEffect, useState } from "react";
import { Slide } from "react-slideshow-image";
import "react-slideshow-image/dist/styles.css";
import { useMediaQuery } from "../useMediaQuery";
import { breakpoints } from "../styles/utils";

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
  SlideImage,
  Image,
  SlideText,
  ProductText,
} from "../styles/Home";

import { useLanguage } from "../LanguageContext";

function Home() {
  const { language } = useLanguage();
  const translations = require(`../../translations/${language}.json`);
  const isPhone = useMediaQuery(`(max-width: ${breakpoints.phone})`);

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
            {isPhone ? (
              <pre>{translations.vision2}</pre>
            ) : (
              <pre>{translations.vision}</pre>
            )}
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
          {translations.service.services.map(
            (
              service: {
                title: string;
                longTitle: string;
                description: string;
                image: string;
                descriptions: string[];
                url: string;
              },
              index: number
            ) => (
              <SlideContent key={index}>
                <SlideImage
                  src="/images/home/slideshow-image.png"
                  alt="service"
                />
                <SlideText>
                  <div>
                    <pre>
                      {service.longTitle ? service.longTitle : service.title}
                    </pre>
                    <pre>
                      {service.description
                        ? service.description
                        : service.descriptions.map(
                            (desc: string, i: number) => <p>{desc}</p>
                          )}
                    </pre>
                  </div>
                  <Button
                    margin="20px 0 0 0"
                    onClick={() => {
                      window.location.href = service.url;
                    }}
                  >
                    {translations.home.button}
                  </Button>
                </SlideText>
              </SlideContent>
            )
          )}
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
