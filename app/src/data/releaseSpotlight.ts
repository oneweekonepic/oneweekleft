import { christmas2026Links, christmas2026PurchaseLinks } from './christmas2026';
import artwork from '../assets/images/singles/LET THE BELLS DEFY THE DARK.png';

type ReleaseSpotlightConfig = {
  enabled: boolean;
  anchor: string;
  heading: string;
  title: string;
  artist: string;
  genre: string;
  tagline: string;
  description: string;
  artwork: ImageMetadata;
  video: string | null;
  poster: string | null;
  status: 'released' | 'coming-soon';
  startDate: string | null;
  endDate: string | null;
  purchaseLinks: {
    itunes: string | null;
    amazon: string | null;
    qobuz: string | null;
  };
  links: {
    spotify: string | null;
    appleMusic: string | null;
    amazonMusic: string | null;
    youtubeMusic: string | null;
    deezer: string | null;
    tidal: string | null;
  };
};

export const releaseSpotlight: ReleaseSpotlightConfig = {
  enabled: true,
  anchor: 'christmas',
  heading: 'Christmas Special 2026',
  title: 'LET THE BELLS DEFY THE DARK',
  artist: 'ONE WEEK LEFT',
  genre: 'Alternative Metal / Hard Rock',
  tagline: 'A little Christmas magic… with a rock soul.',
  description: 'A powerful Christmas anthem about hope, unity and keeping the light alive.',
  artwork,
  video: '/videos/let-the-bells-defy-the-dark.mp4',
  poster: '/images/let-the-bells-defy-the-dark-poster.jpg',
  status: 'released',
  startDate: null,
  endDate: null,
  links: christmas2026Links,
  purchaseLinks: christmas2026PurchaseLinks,
};
