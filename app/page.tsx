import Image from 'next/image';
import SupperClubSignupCard from './components/supper-club-signup-card';

const INSTAGRAM_CHANNELS = [
  {
    handle: '@infusedeventsco',
    label: 'Infused Events',
    description: "Curated, culture-rich events you won't forget.",
    url: 'https://www.instagram.com/infusedeventsco',
    emoji: '🎉',
  },
  {
    handle: '@mariajuanita.ca',
    label: 'Adventures with Maria Juanita',
    description: 'Island life, travel, and unforgettable experiences.',
    url: 'https://www.instagram.com/mariajuanita.ca',
    emoji: '🌴',
  },
  {
    handle: '@Rmchefservices',
    label: 'RM Chef Services',
    description: 'Private dining experiences crafted with passion.',
    url: 'https://www.instagram.com/Rmchefservices',
    emoji: '🍽️',
  },
];

const WW_MEDIA_URL = process.env.NEXT_PUBLIC_WW_MEDIA_URL ?? 'https://wwmedia.ca';
const WW_MEDIA_WRITING_URL = process.env.NEXT_PUBLIC_WW_MEDIA_WRITING_URL ?? WW_MEDIA_URL;

export default function Home() {
  return (
    <main className='min-h-screen flex flex-col items-center px-6 py-16' style={{ backgroundColor: '#284139', fontFamily: 'var(--font-lato)' }}>
      {/* Logo / Brand */}
      <header className='fade-in-up flex flex-col items-center gap-4 mb-12' style={{ animationDelay: '0s' }}>
        <div className='logo-float'>
          <div className='rounded-full overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-3xl' style={{ width: 180, height: 180, backgroundColor: '#284139' }}>
            <Image src='/Mariajuanita logo.jpg' alt='Maria Juanita logo' width={180} height={180} style={{ objectFit: 'cover' }} priority />
          </div>
        </div>

        <h1 className='gold-glow text-5xl sm:text-6xl font-bold tracking-wide text-center' style={{ color: '#F8D794', fontFamily: 'var(--font-playfair)' }}>
          Maria Juanita
        </h1>
      </header>

      {/* Coming Soon Banner */}
      <section
        className='fade-in-up w-full max-w-xl rounded-2xl px-8 py-6 mb-14 text-center shadow-md transition-all duration-300 hover:shadow-lg'
        style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.1s' }}
      >
        <p className='text-xs uppercase tracking-widest mb-2' style={{ color: '#809076' }}>
          Our full website is
        </p>
        <h2 className='text-2xl sm:text-3xl font-semibold' style={{ color: '#F8D794', fontFamily: 'var(--font-playfair)' }}>
          Coming Soon ✨
        </h2>
        <p className='mt-3 text-sm leading-relaxed' style={{ color: '#e0e0e0' }}>
          Something beautiful is in the works. In the meantime, follow along on Instagram — that&apos;s where the magic happens.
        </p>
        <p className='mt-3 text-sm' style={{ color: '#809076' }}>
          Enquiries:{' '}
          <a href='mailto:Info@mariajuanita.ca' className='underline hover:opacity-80 transition-opacity' style={{ color: '#F8D794' }}>
            Info@mariajuanita.ca
          </a>
        </p>
      </section>

      {/* Cannabis Cooking Masterclasses */}
      <div
        className='fade-in-up card-hover w-full max-w-xl rounded-2xl overflow-hidden shadow-md flex flex-col'
        style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.2s' }}
      >
        <div className='w-full'>
          <Image
            src='https://imagedelivery.net/ecdEo-DBm7G7aeUYmdFLBA/cfedf849-c49a-4177-0966-5765c936e600/w=800'
            alt='Cannabis Cooking Masterclass'
            width={800}
            height={1000}
            style={{ objectFit: 'contain', width: '100%', height: 'auto' }}
            unoptimized
          />
        </div>
        <div className='flex flex-col px-6 py-5'>
          <span className='font-bold text-base leading-snug' style={{ fontFamily: 'var(--font-playfair)', color: '#F8D794' }}>
            Cannabis Cooking Masterclasses
          </span>
          <span className='text-sm mt-0.5 leading-snug' style={{ color: '#e0e0e0' }}>
            Private in-home instruction — elevated culinary experiences.
          </span>
          <span className='text-xs mt-2 leading-relaxed flex flex-wrap gap-x-3 gap-y-1'>
            <a
              href='https://www.instagram.com/mariajuanita.ca'
              target='_blank'
              rel='noopener noreferrer'
              className='font-medium underline decoration-dotted underline-offset-2 hover:decoration-solid'
              style={{ color: '#BB6830' }}
            >
              @mariajuanita.ca
            </a>
            <a
              href='https://www.instagram.com/infusedeventsco'
              target='_blank'
              rel='noopener noreferrer'
              className='font-medium underline decoration-dotted underline-offset-2 hover:decoration-solid'
              style={{ color: '#BB6830' }}
            >
              @infusedeventsco for details
            </a>
          </span>
        </div>
      </div>

      {/* Cookbook Coming Soon */}
      <div
        className='fade-in-up w-full max-w-xl rounded-2xl px-8 py-5 mt-4 text-center shadow-md transition-all duration-300 hover:shadow-lg'
        style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.28s' }}
      >
        <p className='text-xs uppercase tracking-widest mb-1' style={{ color: '#809076' }}>
          Coming Soon
        </p>
        <h2 className='text-xl sm:text-2xl font-semibold' style={{ color: '#F8D794', fontFamily: 'var(--font-playfair)' }}>
          Cookbook 📖
        </h2>
        <p className='mt-2 text-sm leading-relaxed' style={{ color: '#e0e0e0' }}>
          Maria Juanita&apos;s cookbook is on its way. Stay tuned.
        </p>
      </div>

      {/* Supper Club Signup */}
      <SupperClubSignupCard />

      {/* Vendor Enquiry Card */}
      <a
        href='mailto:Info@mariajuanita.ca?subject=Vendor%20Enquiry'
        className='fade-in-up card-hover w-full max-w-xl rounded-2xl px-6 py-5 mt-4 mb-10 flex items-center gap-5 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
        style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.34s' }}
      >
        <div className='shrink-0 rounded-xl flex items-center justify-center text-3xl shadow-md' style={{ width: 72, height: 72, backgroundColor: '#1e3530' }} aria-hidden='true'>
          🛖
        </div>
        <div className='flex flex-col flex-1 min-w-0'>
          <span className='font-bold text-base leading-snug' style={{ fontFamily: 'var(--font-playfair)', color: '#F8D794' }}>
            Become a Vendor
          </span>
          <span className='text-sm mt-0.5 leading-snug' style={{ color: '#e0e0e0' }}>
            Interested in vending at one of our events?
          </span>
          <span className='text-xs mt-2 font-medium' style={{ color: '#BB6830' }}>
            Send us an email →
          </span>
        </div>
      </a>

      {/* Venue Partners Section */}
      <section className='w-full max-w-xl flex flex-col gap-4 mb-10'>
        <div>
          <p className='fade-in-up text-center text-xs uppercase tracking-widest mb-1.5' style={{ color: '#809076', animationDelay: '0.4s' }}>
            Event Partnerships
          </p>
          <p className='fade-in-up text-center text-xs mb-3' style={{ color: '#809076', animationDelay: '0.42s' }}>
            Learn more about our preferred venues
          </p>
        </div>
        <a
          href='https://www.maryjaneandpaint.ca'
          target='_blank'
          rel='noopener noreferrer'
          className='fade-in-up card-hover w-full rounded-2xl px-6 py-5 flex items-center gap-5 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
          style={{ backgroundColor: '#111A19', border: '2px solid #BB6830', animationDelay: '0.44s' }}
        >
          <div className='shrink-0 rounded-xl overflow-hidden shadow-md' style={{ width: 72, height: 72, background: '#fff' }}>
            <Image src='/maryjane_192.png' alt='Mary Jane & Paint logo' width={72} height={72} style={{ objectFit: 'cover' }} />
          </div>
          <div className='flex flex-col flex-1 min-w-0'>
            <span className='font-bold text-base leading-snug' style={{ fontFamily: 'var(--font-playfair)', color: '#F8D794' }}>
              Mary Jane &amp; Paint
            </span>
            <span className='text-sm mt-0.5 leading-snug' style={{ color: '#e0e0e0' }}>
              Vancouver Island&apos;s official co-host
            </span>
            <span className='text-xs mt-2 font-medium' style={{ color: '#BB6830' }}>
              Visit the website →
            </span>
          </div>
        </a>
      </section>

      {/* Instagram Channel Cards */}
      <section className='w-full max-w-xl flex flex-col gap-5'>
        <div>
          <p className='fade-in-up text-center text-xs uppercase tracking-widest mb-1.5' style={{ color: '#809076', animationDelay: '0.25s' }}>
            Find us on Instagram
          </p>
          <p className='fade-in-up text-center text-xs mb-3' style={{ color: '#809076', animationDelay: '0.28s' }}>
            Visit any profile
          </p>
        </div>

        {INSTAGRAM_CHANNELS.map((channel, index) => (
          <a
            key={channel.handle}
            href={channel.url}
            target='_blank'
            rel='noopener noreferrer'
            className='fade-in-up card-hover flex items-center gap-4 rounded-2xl px-6 py-5 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
            style={{
              backgroundColor: '#111A19',
              border: '1px solid #809076',
              animationDelay: `${0.35 + index * 0.12}s`,
            }}
          >
            <span className='text-3xl' aria-hidden='true'>
              {channel.emoji}
            </span>
            <div className='flex flex-col flex-1 min-w-0'>
              <span className='font-bold text-base leading-snug' style={{ fontFamily: 'var(--font-playfair)', color: '#F8D794' }}>
                {channel.label}
              </span>
              <span
                className='text-sm font-medium underline decoration-dotted underline-offset-2 hover:decoration-solid break-all'
                style={{ color: '#BB6830' }}
                aria-label={`Open ${channel.handle} on Instagram`}
              >
                {channel.handle}
              </span>
              <span className='text-sm mt-1 leading-snug' style={{ color: '#e0e0e0' }}>
                {channel.description}
              </span>
            </div>

            {/* Instagram icon */}
            <svg
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
              fill='none'
              stroke='#BB6830'
              strokeWidth='1.8'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='w-6 h-6 shrink-0'
              aria-hidden='true'
            >
              <rect x='2' y='2' width='20' height='20' rx='5' ry='5' />
              <circle cx='12' cy='12' r='4' />
              <circle cx='17.5' cy='6.5' r='1' fill='#BB6830' stroke='none' />
            </svg>
          </a>
        ))}
      </section>

      {/* WW Media Card */}
      <section
        className='fade-in-up w-full max-w-xl rounded-2xl px-7 py-6 mt-8 shadow-md transition-all duration-300 hover:shadow-lg'
        style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.56s' }}
      >
        <p className='text-xs uppercase tracking-widest mb-2' style={{ color: '#809076' }}>
          Media Feature
        </p>
        <h2 className='text-2xl sm:text-3xl font-semibold' style={{ color: '#F8D794', fontFamily: 'var(--font-playfair)' }}>
          Renee Hollingsworth, Director of Tourism &amp; Hospitality at WW Media
        </h2>
        <p className='mt-3 text-sm leading-relaxed' style={{ color: '#e0e0e0' }}>
          Explore WW Media and discover featured writing.
        </p>

        <div className='mt-4 flex flex-wrap gap-3'>
          {[
            { handle: '@wwmedia.ca', url: 'https://www.instagram.com/wwmedia.ca', label: 'WW Media Canada' },
            { handle: '@wwmedia.usa', url: 'https://www.instagram.com/wwmedia.usa', label: 'WW Media USA' },
          ].map((account) => (
            <a
              key={account.handle}
              href={account.url}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`Open ${account.label} on Instagram`}
              className='inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 transition-all duration-300 hover:opacity-80'
              style={{ backgroundColor: '#1f312d', color: '#BB6830', border: '1px solid #BB6830' }}
            >
              <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' className='w-3.5 h-3.5' aria-hidden='true'>
                <rect x='2' y='2' width='20' height='20' rx='5' ry='5' />
                <circle cx='12' cy='12' r='4' />
                <circle cx='17.5' cy='6.5' r='1' fill='currentColor' stroke='none' />
              </svg>
              {account.handle}
            </a>
          ))}
        </div>

        <div className='mt-5 flex flex-wrap gap-3'>
          <a
            href={WW_MEDIA_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='card-hover inline-flex items-center rounded-xl px-5 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 transition-all duration-300'
            style={{ backgroundColor: '#1f312d', color: '#F8D794', border: '1px solid #BB6830' }}
          >
            Visit WW Media
          </a>
          <a
            href={WW_MEDIA_WRITING_URL}
            target='_blank'
            rel='noopener noreferrer'
            className='card-hover inline-flex items-center rounded-xl px-5 py-2.5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 transition-all duration-300'
            style={{ backgroundColor: '#1f312d', color: '#F8D794', border: '1px solid #BB6830' }}
          >
            Read Renee&apos;s Writing
          </a>
        </div>
      </section>

      {/* Payment Availability */}
      <div
        className='fade-in-up w-full max-w-xl rounded-2xl px-8 py-4 mt-10 text-center shadow-md transition-all duration-300 hover:shadow-lg'
        style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.6s' }}
      >
        <p className='text-xs uppercase tracking-widest mb-2 font-medium' style={{ color: '#809076' }}>
          Payment Availability
        </p>
        <p className='text-sm leading-relaxed' style={{ color: '#e0e0e0' }}>
          Secure payment options for classes, events, cookbooks &amp; merch — coming soon.
        </p>
      </div>

      {/* Footer */}
      <footer className='mt-16 text-center text-sm space-y-2 transition-colors duration-300' style={{ color: '#809076' }}>
        <p>
          <a href='mailto:Info@mariajuanita.ca' className='underline hover:opacity-80 transition-opacity duration-300' style={{ color: '#809076' }}>
            Info@mariajuanita.ca
          </a>
        </p>
        <p>&copy; {new Date().getFullYear()} Maria Juanita. All rights reserved.</p>
      </footer>
    </main>
  );
}
