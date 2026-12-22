import { ExternalLink, Mail, ShoppingBag } from 'lucide-react';
import type { Metadata } from 'next';
import { REGISTRY_DETAILS } from '@/lib/publicWeddingDetails';
import { createPageMetadata } from '@/lib';

export const metadata: Metadata = createPageMetadata({
  path: '/registry',
  title: 'Forever Fest 2026 - Registry',
  description: 'View the gift registry for Forever Fest 2026 - Sean & Eva\'s Wedding.',
});

function RegistryPage() {
  return (
    <div className='w-full max-w-150 mx-auto text-center text-white pt-6 pb-12 px-5 md:px-0'>
      <h1 className='text-4xl md:text-6xl mb-8 font-league-gothic'>Registry</h1>
      <div className='space-y-8 text-lg md:text-xl'>
        <p>
          {REGISTRY_DETAILS.intro}
        </p>

        {/* Universal Registry */}
        <div className='bg-white/10 backdrop-blur-xs rounded-lg p-8'>
          <h2 className='text-2xl mb-4 font-league-gothic'>Online Registry</h2>
          <a
            aria-label='Go to MyRegistry.com registry page'
            className='inline-flex items-center justify-center gap-3 bg-white/20 hover:bg-white/30 transition-colors duration-200 rounded-lg p-6 group text-xl font-league-gothic'
            href={REGISTRY_DETAILS.url}
            rel='noopener noreferrer'
            target='_blank'
          >
            <ShoppingBag className='w-6 h-6 text-white group-hover:scale-110 transition-transform duration-200' />
            <span>MyRegistry.com</span>
            <ExternalLink className='w-4 h-4 text-white/70 group-hover:text-white transition-colors duration-200' />
          </a>
        </div>

        {/* Mailing Address */}
        <div className='bg-white/10 backdrop-blur-xs rounded-lg p-8'>
          <div className='flex items-center justify-center gap-2 mb-4'>
            <Mail className='w-6 h-6 text-lavender-pink' />
            <h2 className='text-2xl font-league-gothic'>Cards & Letters</h2>
          </div>
          <p className='text-base md:text-lg'>
            {REGISTRY_DETAILS.mailNote}
          </p>
        </div>
      </div>
    </div>
  );
}

export default RegistryPage;
