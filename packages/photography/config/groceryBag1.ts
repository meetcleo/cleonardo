import { PhotographyConfig } from '../types/types';

const config: PhotographyConfig = {
  focalPoint: {
    originalImage: {
      dimensions: {
        width: 2000,
        height: 2000,
      },
      focalPoint: {
        x: 960,
        y: 1180,
        normalizedX: 0.48,
        normalizedY: 0.59,
      },
    },
    crops: {
      PORTRAIT_LARGE: {
        extractParams: {
          top: 0,
          left: 380,
          width: 924,
          height: 2000,
        },
        targetDimensions: {
          width: 375,
          height: 812,
        },
        zoom: 1,
      },
      LANDSCAPE_LARGE: {
        extractParams: {
          top: 500,
          left: 0,
          width: 2000,
          height: 1125,
        },
        targetDimensions: {
          width: 400,
          height: 225,
        },
        zoom: 1,
      },
      LANDSCAPE_RATIO_4_3: {
        extractParams: {
          top: 480,
          left: 0,
          width: 2000,
          height: 1500,
        },
        targetDimensions: {
          width: 400,
          height: 300,
        },
        zoom: 1,
      },
    },
  },
};

export default config;
