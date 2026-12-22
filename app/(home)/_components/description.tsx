import Link from 'next/link';
import { HOME_DESCRIPTION } from '@/lib/publicWeddingDetails';

export function Description() {
  return (
    <div className='text-white text-lg max-w-130 px-5 mx-auto text-center mt-5 leading-relaxed'>
      <p>{HOME_DESCRIPTION}</p>
      <p className='mt-4 mb-6 text-4xl font-alex-brush text-papaya-whip'>With love, Sean &amp; Eva</p>
      <Link className='inline-block rounded-full bg-papaya-whip px-8 py-3 text-penn-blue font-league-gothic text-2xl hover:bg-white' href='/photos'>
        View Wedding Photos
      </Link>
    </div>
  );
}
