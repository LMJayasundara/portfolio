import Link from 'next/link';
import { NavMenu } from '@/components/nav-menu';
import { NavigationSheet } from '@/components/navigation-sheet';
import { avatar } from '@/constants';
import { ModeToggle } from './mode-toggle';

const pill =
  'pointer-events-auto flex items-center rounded-full border bg-background/80 shadow-float backdrop-blur-md backdrop-saturate-150';

const Navbar = () => {
  // "Lahiru Jayasundara" -> "Lahiru J."
  const parts = avatar.name.split(' ');
  const shortName = parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0]}.` : avatar.name;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3">
      {/* Desktop: a floating pill, centred */}
      <div className="hidden justify-center md:flex">
        <div className={`${pill} gap-0.5 p-1`}>
          <NavMenu />
          <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />
          <ModeToggle />
        </div>
      </div>

      {/* Mobile: name, theme toggle and the menu sheet */}
      <div className={`${pill} justify-between py-1 pr-1 pl-5 md:hidden`}>
        <Link
          href="/"
          className="font-serif text-2xl leading-none tracking-[-0.01em] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {shortName}
        </Link>
        <div className="flex items-center gap-1">
          <ModeToggle />
          <NavigationSheet name={shortName} />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
