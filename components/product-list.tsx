import { ArrowUpRight } from 'lucide-react';
import { products } from '@/data';

/** The hero's "Products I've built" list: name, domain and one line each, linking out. */
export function ProductList() {
  return (
    <div className="mt-12 border-t pt-6">
      <p className="eyebrow mb-3">Products I&apos;ve built</p>
      <ul className="grid gap-x-6 sm:grid-cols-2">
        {products.map(product => (
          <li key={product.title}>
            <a
              href={product.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group -mx-3 flex items-start justify-between gap-4 rounded-lg px-3 py-3 transition-colors duration-150 outline-none hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-medium text-foreground">{product.title}</span>
                  {product.label && (
                    <span className="font-mono text-xs text-muted-foreground">{product.label}</span>
                  )}
                </span>
                {product.tagline && (
                  <span className="mt-0.5 block text-sm leading-[22px] text-muted-foreground">
                    {product.tagline}
                  </span>
                )}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
