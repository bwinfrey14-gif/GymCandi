export type ScreenId = 'home' | 'shop' | 'prive';
export type ColorwayId = 'espresso' | 'ivory';
export type GalleryViewId = 'front' | 'side' | 'back' | 'detail';
export type SampleSize = 'XS' | 'S' | 'M' | 'L' | 'XL' | '1X' | '2X';
export type InseamOptionId = '25" Petite' | '27" Reg' | '29" Tall';
export type FitTabId = 'size' | 'inseam' | 'finder';

export interface SizeRow {
  size: SampleSize;
  waist: string;
  hip: string;
  bust: string;
}

export interface InseamSpec {
  id: InseamOptionId;
  title: string;
  heightRange: string;
  description: string;
}

export const STORE_URL = 'https://gymcandi.com';

export const COLORWAYS: Record<ColorwayId, { label: string; display: string; frontImg: string; frontAlt: string }> = {
  espresso: {
    label: 'Espresso',
    display: 'Espresso / Ivory Piping',
    frontImg: './assets/view-front-black.jpg',
    frontAlt: 'Front view of the Contour Set in Espresso with ivory contrast piping and gold zip front'
  },
  ivory: {
    label: 'Ivory',
    display: 'Ivory / Matte Cream',
    frontImg: './assets/view-front-ivory.jpg',
    frontAlt: 'Front view of the Contour Set in Ivory with matte fabric and gold zip front'
  }
};

export const GALLERY_VIEWS: { id: GalleryViewId; label: string; shortLabel: string; thumbSrc?: string }[] = [
  { id: 'front', label: 'Front view', shortLabel: 'Front' },
  { id: 'side', label: 'Side profile', shortLabel: 'Side', thumbSrc: './assets/view-side-contour.jpg' },
  { id: 'back', label: 'Back view', shortLabel: 'Back' },
  { id: 'detail', label: 'Seam & zip detail', shortLabel: 'Detail', thumbSrc: './assets/view-detail-piping.jpg' }
];

export const SAMPLE_SIZE_CHART: SizeRow[] = [
  { size: 'XS', waist: '24–25"', hip: '34–36"', bust: '31–33"' },
  { size: 'S', waist: '26–27"', hip: '36–38"', bust: '33–35"' },
  { size: 'M', waist: '28–30"', hip: '39–41"', bust: '35–37"' },
  { size: 'L', waist: '31–33"', hip: '42–44"', bust: '38–40"' },
  { size: 'XL', waist: '34–36"', hip: '45–47"', bust: '41–43"' },
  { size: '1X', waist: '37–40"', hip: '48–51"', bust: '44–46"' },
  { size: '2X', waist: '41–44"', hip: '52–55"', bust: '47–50"' }
];

export const INSEAM_SPECS: InseamSpec[] = [
  {
    id: '25" Petite',
    title: '25" Petite',
    heightRange: '5\'0"–5\'3"',
    description: 'Hits cleanly at or just above the ankle without bunching on petite frames.'
  },
  {
    id: '27" Reg',
    title: '27" Regular',
    heightRange: '5\'4"–5\'7"',
    description: 'Classic full-length ankle coverage with contour piping ending cleanly at the cuff.'
  },
  {
    id: '29" Tall',
    title: '29" Tall',
    heightRange: '5\'8" and up',
    description: 'Extended leg length designed to reach past the ankle bone on taller proportions.'
  }
];

export const SAMPLE_SIZES: SampleSize[] = ['XS', 'S', 'M', 'L', 'XL', '1X', '2X'];

export function recommendSampleSize(waistInches: number, hipInches: number): SampleSize {
  const hipIdx =
    hipInches <= 36 ? 0 : hipInches <= 38 ? 1 : hipInches <= 41 ? 2 : hipInches <= 44 ? 3 : hipInches <= 47 ? 4 : hipInches <= 51 ? 5 : 6;
  const waistIdx =
    waistInches <= 25 ? 0 : waistInches <= 27 ? 1 : waistInches <= 30 ? 2 : waistInches <= 33 ? 3 : waistInches <= 36 ? 4 : waistInches <= 40 ? 5 : 6;
  return SAMPLE_SIZES[Math.max(hipIdx, waistIdx)];
}

export const PRIVE_PREVIEW_ITEMS = [
  {
    num: '01',
    title: 'Collection first looks',
    copy: 'Early editorial previews before new drops reach the main store.'
  },
  {
    num: '02',
    title: 'Fit & inseam previews',
    copy: 'Early guidance on how upcoming silhouettes fit across curves and heights.'
  },
  {
    num: '03',
    title: 'Signature unboxing',
    copy: 'Bringing the striped mailer, tissue, and care cards onto the screen in small doses.'
  }
];

export const HANDOFF_SECTIONS = [
  {
    heading: 'Build now',
    body: 'Three linked phone screens with wired actions, clear size and inseam guidance, and handoff links to GymCandi.com.'
  },
  {
    heading: 'Leave for later',
    body: 'No separate inventory, payment collection, live accounts, or rewards balances. Verify the Squarespace plan before live features.'
  },
  {
    heading: 'Brian explores',
    body: 'Navigation, layout, components, transitions, phone touch targets, screen-reader labels, and reading order.'
  },
  {
    heading: 'Yatta approves',
    body: 'Official logo exports, app icon, typography, public campaign imagery, fit claims, and anything promised to Privé members.'
  }
];
