// styles/media.ts
import { css } from "styled-components";

// Breakpoint
export const breakpoints = {
  tablet: "1027px",
  phone: "800px",
};

export const media = {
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
