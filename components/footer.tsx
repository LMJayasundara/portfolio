import Link from 'next/link';
import { avatar, navItems } from '@/constants';

const Footer = () => {
  return (
    <footer className="w-full">
      <div className="mx-auto w-full max-w-4xl px-6">
        <div className="flex flex-col items-center justify-between gap-4 border-t py-8 font-mono text-[13px] leading-5 text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {avatar.name}. All rights reserved.
          </p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
            {navItems.map(item => (
              <Link
                key={item.url}
                href={item.url}
                className="rounded-sm transition-colors duration-150 outline-none hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
