// styles/media.ts
import { css } from "styled-components";

// Breakpoint
export const breakpoints = {
  desktop: "1200px",
  tablet: "768px",
  phone: "600px",
};

export const media = {
  desktop: (styles: any) => css`
    @media (min-width: ${breakpoints.desktop}) {
      ${styles}
    }
  `,
  tablet: (styles: any) => css`
    @media (max-width: ${breakpoints.tablet}) {
      ${styles}
    }
  `,
  phone: (styles: any) => css`
    @media (max-width: ${breakpoints.phone}) {
      ${styles}
    }
  `,
};
