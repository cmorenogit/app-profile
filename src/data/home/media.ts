/**
 * Images of the home page. Files are imported by URL so Vite fingerprints them;
 * sizes are declared here to reserve the space before each image loads.
 */
const files = import.meta.glob<string>('../../assets/home/**/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
});

export interface Media {
  src: string;
  width: number;
  height: number;
  srcset?: string;
  sizes?: string;
}

function url(path: string): string {
  const file = files[`../../assets/home/${path}.webp`];
  if (!file) throw new Error(`Missing home image: ${path}`);
  return file;
}

const single = (path: string, width: number, height: number): Media => ({
  src: url(path),
  width,
  height,
});

/** `path-<width>.webp` files, smallest first. The largest one is the declared size. */
const responsive = (path: string, widths: number[], ratio: number, sizes: string): Media => {
  const largest = widths[widths.length - 1];
  return {
    src: url(`${path}-${largest}`),
    width: largest,
    height: Math.round(largest / ratio),
    srcset: widths.map((w) => `${url(`${path}-${w}`)} ${w}w`).join(', '),
    sizes,
  };
};

const cover = (name: string) =>
  responsive(
    `${name}/cover`,
    [400, 800, 1200],
    1.875,
    '(min-width: 956px) 30vw, (min-width: 645px) 45vw, 92vw',
  );
const studio = (name: string) =>
  responsive(`studio/${name}`, [1000, 2100], 1.5, '(min-width: 740px) 45vw, 92vw');
const screen = (name: string, ratio: number) =>
  responsive(name, [1160, 2320], ratio, '(max-width: 1184px) 100vw, 1160px');

export const portrait = url('profile/portrait');

export const covers = {
  ubero: cover('ubero'),
  daless: cover('daless'),
  vinacer: cover('vinacer'),
};

export const studioImages = {
  keychain: studio('keychain'),
  series: studio('series'),
  relief: studio('relief'),
  base: studio('base'),
  lift: studio('lift'),
  fit: studio('fit'),
};

export const statuslineImages = {
  full: single('statusline/full', 2268, 196),
  fullZoom: single('statusline/full-zoom', 936, 476),
  compact: single('statusline/compact', 1836, 125),
  compactZoom: single('statusline/compact-zoom', 936, 300),
};

export const uberoFilters = {
  cocoa: {
    desktop: single('ubero/cocoa-desktop', 1228, 655),
    mobile: single('ubero/cocoa-mobile', 374, 855),
  },
  coffee: {
    desktop: single('ubero/coffee-desktop', 1228, 655),
    mobile: single('ubero/coffee-mobile', 374, 599),
  },
};

export const vinacerNames = {
  one: single('vinacer/names-mobile', 780, 544),
  two: single('vinacer/two-names', 390, 290),
};

/** Same order as `gallery.works[*].shots` in the copy. `detail` marks partial captures. */
export const galleryShots = {
  ubero: [
    { mobile: single('ubero/home-mobile', 780, 1610), desktop: screen('ubero/home-desktop', 2880 / 1526) },
    { mobile: uberoFilters.cocoa.mobile, desktop: uberoFilters.cocoa.desktop },
  ],
  daless: [
    { mobile: single('daless/home-mobile', 780, 1568), desktop: screen('daless/home-desktop', 2880 / 2080) },
    { mobile: single('daless/catalog-mobile', 390, 844), desktop: single('daless/catalog-desktop', 1440, 818) },
    { mobile: single('daless/filters-mobile', 390, 860), desktop: single('daless/filters-desktop', 1440, 861) },
  ],
  vinacer: [
    { mobile: single('vinacer/store-mobile', 780, 528), desktop: screen('vinacer/store-desktop', 2880 / 796), detail: true },
    { mobile: vinacerNames.one, desktop: single('vinacer/names-desktop', 1096, 618), detail: true },
  ],
};
