import Link from 'next/link';
import { createPageMetadata } from '@/lib';

export const metadata = {
  ...createPageMetadata({
    path: '/rsvp',
    title: 'Forever Fest 2026 - Thank You',
    description: 'Forever Fest has concluded. Thank you for celebrating with us!',
  }),
  robots: 'noindex',
};

export default function RsvpPage() {
  return (
    <div className='max-w-150 mx-auto text-center text-white py-12 px-5'>
      <h1 className='text-5xl md:text-6xl font-league-gothic'>Forever Fest has concluded!</h1>
      <p className='my-6 text-lg'>We got married on October 17, 2026. We no longer need your RSVP or address. Thank you for making our weekend so special!</p>
      <div className='flex justify-center gap-6 font-league-gothic text-2xl underline underline-offset-4'>
        <Link href='/schedule'>Relive the Weekend</Link>
        <Link href='/photos'>View Photos</Link>
      </div>
    </div>
  );
}
