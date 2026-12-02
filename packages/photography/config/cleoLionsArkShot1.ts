import { PhotographyConfig } from '../types/types';

const config: PhotographyConfig = {
  focalPoint: {
    originalImage: {
      dimensions: {
        width: 1796,
        height: 1346,
      },
      focalPoint: {
        x: 591.7,
        y: 826,
        normalizedX: 0.3295,
        normalizedY: 0.6137,
      },
    },
    crops: {
      PORTRAIT_LARGE: {
        extractParams: {
          top: 0,
          left: 281,
          width: 622,
          height: 1346,
        },
        targetDimensions: {
          width: 375,
          height: 812,
        },
        zoom: 1,
      },
    },
  },
};

export default config;
