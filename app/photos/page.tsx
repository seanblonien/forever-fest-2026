import { ExternalLink } from 'lucide-react';
import { WEDDING_PHOTOS } from '@/lib/weddingPhotos';
import { WeddingPhoto } from '@/components/shared/wedding-photo';
import { createPageMetadata } from '@/lib';
import { GUEST_PHOTO_ALBUM } from '@/lib/guestInformation';

export const metadata = createPageMetadata({
  path: '/photos',
  title: 'Forever Fest 2026 - Wedding Photos & Trailer',
  description: 'Watch Sean and Eva’s wedding trailer, browse the official gallery by Weddings Unlimited and see the weekend through our guests’ eyes.',
});

const HIGHLIGHTS = [
  WEDDING_PHOTOS.firstLook,
  WEDDING_PHOTOS.hands,
  WEDDING_PHOTOS.aisle,
  WEDDING_PHOTOS.ceremony,
  WEDDING_PHOTOS.kiss,
  WEDDING_PHOTOS.veil,
  WEDDING_PHOTOS.skyline,
  WEDDING_PHOTOS.twirl,
  WEDDING_PHOTOS.dance,
  WEDDING_PHOTOS.exit,
];

export default function PhotosPage() {
  return (
    <div className='w-full max-w-150 mx-auto text-center text-white pt-6 pb-12 px-5'>
      <h1 className='text-5xl md:text-6xl font-league-gothic'>Wedding Photos</h1>
      <p className='text-3xl md:text-4xl font-alex-brush text-papaya-whip mt-3 mb-8'>From the rooftop to the dance floor</p>
      <section aria-labelledby='trailer-title' className='mb-10'>
        <h2 className='text-3xl font-league-gothic mb-3' id='trailer-title'>Our Wedding Trailer</h2>
        <video
          controls
          playsInline
          aria-labelledby='trailer-title'
          className='mx-auto w-full max-w-[min(20rem,40svh)] aspect-[9/16] rounded-xl bg-black shadow-xl'
          height={1920}
          poster='/wedding/trailer-poster.jpg'
          preload='none'
          src='/wedding/trailer.mp4'
          width={1080}
        >
          <track kind='captions' label='English' src='/wedding/trailer.vtt' srcLang='en' />
          <a href='/wedding/trailer.mp4'>Watch our wedding trailer</a>
        </video>
        <p className='mt-3 text-papaya-whip'>55 seconds · Film by Weddings Unlimited</p>
      </section>
      <section className='bg-penn-blue/40 rounded-lg p-6 md:p-10 mb-6'>
        <WeddingPhoto {...WEDDING_PHOTOS.sunset} />
        <h2 className='mt-5 text-3xl font-league-gothic'>Official Wedding Gallery</h2>
        <p className='my-5 text-lg leading-relaxed'>
          Relive October 17 at DEC on Dragon through the lens of our photographers at
          Weddings Unlimited.
        </p>
        <a
          className='inline-flex items-center gap-3 rounded-full bg-papaya-whip px-6 py-3 text-penn-blue font-league-gothic text-2xl hover:bg-white'
          href='https://weddingsunlimited.mypixhome.com/eva-sean-at-dec-on-dragon/'
          rel='noopener noreferrer'
          target='_blank'
        >
          View Official Gallery
          <ExternalLink aria-hidden='true' className='size-5' />
        </a>
      </section>
      <section className='bg-penn-blue/40 rounded-lg p-6 md:p-10'>
        <WeddingPhoto {...WEDDING_PHOTOS.fest} />
        <h2 className='mt-5 text-3xl font-league-gothic'>Guest Photos &amp; Videos</h2>
        <p className='my-5 text-lg leading-relaxed'>
          We couldn’t be everywhere at once. Thank you for capturing the little moments we missed
          and the big ones we’ll never forget.
        </p>
        <a
          className='inline-flex items-center gap-3 rounded-full bg-papaya-whip px-6 py-3 text-penn-blue font-league-gothic text-2xl hover:bg-white'
          href={GUEST_PHOTO_ALBUM.url}
          rel='noopener noreferrer'
          target='_blank'
        >
          Open Google Photos
          <ExternalLink aria-hidden='true' className='size-5' />
        </a>
        <p className='mt-6 text-papaya-whip'>Still have Forever Fest on your camera roll? We’d love to see your favorites in the shared album.</p>
      </section>
      <section className='mt-12'>
        <h2 className='font-league-gothic text-4xl'>A Few of Our Favorites</h2>
        <p className='mt-2 mb-6 text-papaya-whip'>Photography by Weddings Unlimited</p>
        <div className='grid grid-cols-2 gap-3'>
          {HIGHLIGHTS.map((photo) => (
            <div key={photo.src.src} className={photo.src.width > photo.src.height ? 'col-span-2' : ''}>
              <WeddingPhoto {...photo} />
            </div>
          ))}
        </div>
      </section>
      <p className='mt-8 font-league-gothic text-2xl'>{GUEST_PHOTO_ALBUM.hashtag}</p>
    </div>
  );
}
