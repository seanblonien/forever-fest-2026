'use client';

import Image from 'next/image';
import Zoom from 'react-medium-image-zoom';
import type { StaticImageData } from 'next/image';
import 'react-medium-image-zoom/dist/styles.css';
import '@/styles/zoom-custom.css';

type PhotoProps = {
  alt: string;
  src: StaticImageData;
};

export function WeddingPhoto({ alt, src }: PhotoProps) {
  return (
    <Zoom
      a11yNameButtonUnzoom='Close enlarged photo'
      a11yNameButtonZoom={`Enlarge photo — ${alt}`}
      zoomImg={{ src: src.src, srcSet: src.src }}
      zoomMargin={8}
    >
      <Image
        alt={alt}
        className='w-full h-auto rounded-lg'
        placeholder='blur'
        sizes={src.width > src.height ? '(max-width: 600px) 95vw, 560px' : '(max-width: 600px) 46vw, 275px'}
        src={src}
      />
    </Zoom>
  );
}
