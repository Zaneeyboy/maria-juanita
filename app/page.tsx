import Image from 'next/image';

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

export default function Home() {
  return (
    <main className='min-h-screen flex flex-col items-center px-6 py-16' style={{ backgroundColor: '#284139', fontFamily: 'var(--font-lato)' }}>
      {/* Logo / Brand */}
      <header className='fade-in-up flex flex-col items-center gap-4 mb-12' style={{ animationDelay: '0s' }}>
        <div className='logo-float'>
          <div className='rounded-full overflow-hidden shadow-2xl' style={{ width: 180, height: 180, backgroundColor: '#284139' }}>
            <Image src='/Mariajuanita logo.jpg' alt='Maria Juanita logo' width={180} height={180} style={{ objectFit: 'cover' }} priority />
          </div>
        </div>

        <h1 className='gold-glow text-4xl sm:text-5xl font-bold tracking-wide text-center' style={{ color: '#F8D794', fontFamily: 'var(--font-playfair)' }}>
          Maria Juanita
        </h1>
      </header>

      {/* Coming Soon Banner */}
      <section className='fade-in-up w-full max-w-xl rounded-2xl px-8 py-6 mb-14 text-center shadow-md' style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.1s' }}>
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

      {/* Mary Jane & Paint Collaboration Card */}
      <a
        href='https://www.maryjaneandpaint.ca'
        target='_blank'
        rel='noopener noreferrer'
        className='fade-in-up card-hover w-full max-w-xl rounded-2xl px-6 py-5 flex items-center gap-5 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
        style={{ backgroundColor: '#111A19', border: '2px solid #BB6830', animationDelay: '0.2s' }}
      >
        {/* Logo */}
        <div className='shrink-0 rounded-xl overflow-hidden shadow-md' style={{ width: 72, height: 72, background: '#fff' }}>
          <Image src='/maryjane_192.png' alt='Mary Jane & Paint logo' width={72} height={72} style={{ objectFit: 'cover' }} />
        </div>

        {/* Text */}
        <div className='flex flex-col flex-1 min-w-0'>
          <span className='font-bold text-base leading-snug' style={{ fontFamily: 'var(--font-playfair)', color: '#F8D794' }}>
            Mary Jane &amp; Paint
          </span>
          <span className='text-sm mt-0.5 leading-snug' style={{ color: '#e0e0e0' }}>
            Maria Juanita&apos;s official host for Vancouver Island
          </span>
          <span className='text-xs mt-2 font-medium' style={{ color: '#BB6830' }}>
            Tap to visit the website →
          </span>
        </div>
      </a>

      {/* Vendor Enquiry Card */}
      <a
        href='mailto:Info@mariajuanita.ca?subject=Vendor%20Enquiry'
        className='fade-in-up card-hover w-full max-w-xl rounded-2xl px-6 py-5 mt-4 flex items-center gap-5 shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400'
        style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.28s' }}
      >
        {/* Icon */}
        <div className='shrink-0 rounded-xl flex items-center justify-center text-3xl shadow-md' style={{ width: 72, height: 72, backgroundColor: '#1e3530' }} aria-hidden='true'>
          🛖
        </div>

        {/* Text */}
        <div className='flex flex-col flex-1 min-w-0'>
          <span className='font-bold text-base leading-snug' style={{ fontFamily: 'var(--font-playfair)', color: '#F8D794' }}>
            Become a Vendor
          </span>
          <span className='text-sm mt-0.5 leading-snug' style={{ color: '#e0e0e0' }}>
            Interested in vending at one of our events?
          </span>
          <span className='text-xs mt-2 font-medium' style={{ color: '#BB6830' }}>
            Tap to send us an email →
          </span>
        </div>
      </a>

      {/* Venue Partners */}
      <div
        className='fade-in-up w-full max-w-xl rounded-2xl px-6 py-5 mt-4 flex items-center gap-5 shadow-md relative overflow-hidden'
        style={{ backgroundColor: '#111A19', border: '2px solid #809076', animationDelay: '0.34s' }}
      >
        <span className='absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full' style={{ backgroundColor: '#284139', color: '#F8D794', border: '1px solid #809076' }}>
          Coming Soon
        </span>
        <div className='shrink-0 rounded-xl flex items-center justify-center text-3xl shadow-md' style={{ width: 72, height: 72, backgroundColor: '#1e3530' }} aria-hidden='true'>
          🤝
        </div>
        <div className='flex flex-col flex-1 min-w-0 pr-20'>
          <span className='font-bold text-base leading-snug' style={{ fontFamily: 'var(--font-playfair)', color: '#F8D794' }}>
            Venue Partners
          </span>
          <span className='text-sm mt-0.5 leading-snug' style={{ color: '#e0e0e0' }}>
            Partnering with curated venues to bring you elevated, cannabis-friendly events &amp; brand experiences.
          </span>
          <span className='text-xs mt-2 font-medium' style={{ color: '#BB6830' }}>
            Our venue partners — coming soon →
          </span>
        </div>
      </div>

      {/* Cannabis Cooking Masterclasses */}
      <div
        className='fade-in-up card-hover w-full max-w-xl rounded-2xl px-6 py-5 mt-4 flex items-center gap-5 shadow-md relative overflow-hidden'
        style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.4s' }}
      >
        <span className='absolute top-3 right-3 text-xs font-semibold px-2 py-0.5 rounded-full' style={{ backgroundColor: '#284139', color: '#F8D794', border: '1px solid #809076' }}>
          Coming Soon
        </span>
        <div className='shrink-0 rounded-xl overflow-hidden shadow-md' style={{ width: 72, height: 72 }}>
          <Image src='/Masterclass.jpeg' alt='Cannabis Cooking Masterclass' width={72} height={72} style={{ objectFit: 'cover' }} />
        </div>
        <div className='flex flex-col flex-1 min-w-0 pr-20'>
          <span className='font-bold text-base leading-snug' style={{ fontFamily: 'var(--font-playfair)', color: '#F8D794' }}>
            Cannabis Cooking Masterclasses
          </span>
          <span className='text-sm mt-0.5 leading-snug' style={{ color: '#e0e0e0' }}>
            Private in-home instruction — elevated culinary experiences.
          </span>
          <span className='text-xs mt-2 leading-relaxed flex flex-wrap gap-x-3 gap-y-1'>
            <a href='https://www.instagram.com/mariajuanita.ca' target='_blank' rel='noopener noreferrer' className='font-medium underline decoration-dotted underline-offset-2 hover:decoration-solid' style={{ color: '#BB6830' }}>@mariajuanita.ca</a>
            <a href='https://www.instagram.com/infusedeventsco' target='_blank' rel='noopener noreferrer' className='font-medium underline decoration-dotted underline-offset-2 hover:decoration-solid' style={{ color: '#BB6830' }}>@infusedeventsco for details</a>
          </span>
        </div>
      </div>

      {/* Cookbook Coming Soon */}
      <div className='fade-in-up w-full max-w-xl rounded-2xl px-8 py-5 mt-4 text-center shadow-md' style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.44s' }}>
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

      {/* Payment Options Coming Soon */}
      <div className='fade-in-up w-full max-w-xl rounded-2xl px-8 py-5 mt-4 mb-10 text-center shadow-md' style={{ backgroundColor: '#111A19', border: '1px solid #809076', animationDelay: '0.48s' }}>
        <p className='text-xs uppercase tracking-widest mb-1' style={{ color: '#809076' }}>
          Coming Soon
        </p>
        <h2 className='text-xl sm:text-2xl font-semibold' style={{ color: '#F8D794', fontFamily: 'var(--font-playfair)' }}>
          Payment Options 💳
        </h2>
        <p className='mt-2 text-sm leading-relaxed' style={{ color: '#e0e0e0' }}>
          Online payments for classes, events, cookbooks &amp; merch are on their way — we&apos;re building something seamless for you.
        </p>
      </div>

      {/* Instagram Channel Cards */}
      <section className='w-full max-w-xl flex flex-col gap-5'>
        <div>
          <p className='fade-in-up text-center text-xs uppercase tracking-widest mb-1.5' style={{ color: '#809076', animationDelay: '0.25s' }}>
            Find us on Instagram
          </p>
          <p className='fade-in-up text-center text-xs mb-3' style={{ color: '#809076', animationDelay: '0.28s' }}>
            Tap any card to visit the profile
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

      {/* Footer */}
      <footer className='mt-16 text-center text-xs space-y-1' style={{ color: '#809076' }}>
        <p>
          <a href='mailto:Info@mariajuanita.ca' className='underline hover:opacity-80 transition-opacity' style={{ color: '#809076' }}>
            Info@mariajuanita.ca
          </a>
        </p>
        <p>&copy; {new Date().getFullYear()} Maria Juanita. All rights reserved.</p>
      </footer>
    </main>
  );
}
