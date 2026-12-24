import Link from 'next/link';
import { WEDDING_PHOTOS } from '@/lib/weddingPhotos';
import { WeddingPhoto } from '@/components/shared/wedding-photo';
import { createPageMetadata } from '@/lib';

export const metadata = createPageMetadata({
  path: '/schedule',
  title: 'Forever Fest 2026 - The Weekend',
  description: 'A look back at our welcome party at State & Allen and our wedding at DEC on Dragon in Dallas, October 16–17, 2026.',
});

export default function WeekendPage() {
  return (
    <div className='w-full max-w-150 mx-auto text-center text-white pt-6 pb-12 px-5'>
      <h1 className='text-5xl md:text-6xl font-league-gothic'>The Weekend</h1>
      <p className='text-3xl md:text-4xl font-alex-brush text-papaya-whip mt-3 mb-8'>October 16–17, 2026</p>
      <div className='space-y-6 text-lg leading-relaxed'>
        <section className='bg-penn-blue/40 rounded-lg p-6' id='welcome-party'>
          <p className='text-lavender-pink font-league-gothic text-xl'>FRIDAY · OCTOBER 16</p>
          <h2 className='text-4xl font-league-gothic mb-3'>Welcome Party</h2>
          <p>
            We kicked off the weekend at State &amp; Allen Kitchen + Bar. It was our chance to
            catch up with friends and family before the big day.
          </p>
        </section>
        <section className='bg-penn-blue/40 rounded-lg p-6' id='wedding-day'>
          <p className='text-lavender-pink font-league-gothic text-xl'>SATURDAY · OCTOBER 17</p>
          <h2 className='text-4xl font-league-gothic mb-3'>Wedding Day</h2>
          <div className='grid grid-cols-2 gap-3 my-5'>
            <WeddingPhoto {...WEDDING_PHOTOS.aisle} />
            <WeddingPhoto {...WEDDING_PHOTOS.flowers} />
          </div>
          <p>
            We said “I do” on the rooftop at DEC on Dragon, with the Dallas skyline behind
            us and a disco ball hanging over the aisle.
          </p>
          <div className='my-5'>
            <WeddingPhoto {...WEDDING_PHOTOS.ceremony} />
          </div>
          <p>
            By dinner, the rooftop was lit up with strings of lights. Eva traded her long
            gown for a short dress and we took the dance floor together.
          </p>
          <div className='my-5 space-y-3'>
            <WeddingPhoto {...WEDDING_PHOTOS.table} />
            <WeddingPhoto {...WEDDING_PHOTOS.dance} />
            <WeddingPhoto {...WEDDING_PHOTOS.exit} />
          </div>
          <p>
            Our friends and family lit the way out with glow sticks.
          </p>
        </section>
        <section className='px-2 py-3'>
          <h2 className='text-4xl font-league-gothic mb-3'>Why Forever Fest?</h2>
          <p>
            We met at a Lights All Night pregame in 2022. Two years later, Sean proposed at the
            same festival. When it came time to get married, we wanted a festival of our own.
          </p>
          <p className='mt-4'>The “forever” was our promise to each other. The “fest” was our way of sharing what we love about dance music and the community around it. Ravers call it PLUR.</p>
          <p className='my-6 font-alex-brush text-3xl md:text-4xl text-papaya-whip'>Peace, Love, Unity &amp; Respect</p>
          <Link className='underline underline-offset-4' href='/our-story'>Read our story</Link>
          {' · '}
          <Link className='underline underline-offset-4' href='/photos'>See the photos</Link>
        </section>
      </div>
    </div>
  );
}
