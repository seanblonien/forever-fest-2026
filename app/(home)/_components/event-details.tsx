import Link from 'next/link';

export function EventDetails() {
  return (
    <div className='mx-auto text-center text-white px-3'>
      <h1 className='font-league-gothic text-6xl md:text-7xl'>We got married!</h1>
      <p className='font-alex-brush text-3xl md:text-4xl text-papaya-whip mt-2'>From the dance floor to forever.</p>
      <Link className='inline-block font-league-gothic text-lavender-pink hover:text-white text-2xl mt-4' href='/schedule#wedding-day'>
        <time dateTime='2026-10-17'>October 17, 2026</time>
        {' · DEC on Dragon · Dallas, Texas'}
      </Link>
    </div>
  );
}
