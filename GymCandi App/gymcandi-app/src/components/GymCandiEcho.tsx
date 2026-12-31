import { RadialEcho, type RadialEchoProps } from './radial-echo';

interface GymCandiEchoProps {
  paused?: boolean;
  className?: string;
  children?: React.ReactNode;
  ariaLabel?: string;
}

/**
 * Exact RadialEcho tuning from:
 * GymCandi Image Mod/GymCandi Mobile Screen 1 Prompt
 */
const GYMCANDI_ECHO_CONFIG: RadialEchoProps = {
  compositionPreset: 'lowerFan',
  motionPreset: 'sweep',
  darkColor: '#F7F1E8',
  blueColor: '#A77B35',
  pinkColor: '#B9A28E',
  redColor: '#eab308',
  wineColor: '#211B18',
  blueStop: 0.18,
  pinkStop: 0.28,
  redStop: 0.53,
  wineStop: 0.73,
  flow: 1,
  motionSmoothness: 1,
  colorPhase: 0.23101155,
  phase: 0,
  speed: 0.035,
  ringScale: 1.21,
  ringRotation: -43,
  radius: 0.73,
  zoom: 0.1,
  centerX: 1.13,
  centerY: 1.58,
  repeatX: -0.045,
  repeatY: 0,
  gradientX: 0.84,
  gradientY: -0.12,
  gradientRadius: 1.85,
  gradientCurve: 1,
  colorBalance: 0,
  blur: 0.02,
  blurCenterX: 0.5,
  blurCenterY: 0.45,
  grain: 0.035,
  grainSize: 1.5,
  seed: 1,
  maxFps: 120,
  resolutionScale: 0.8,
  maxDpr: 1.6,
  maxPixels: 1080000,
  blurSamples: 25
};

export function GymCandiEcho({ paused = false, className = '', children, ariaLabel }: GymCandiEchoProps) {
  return (
    <RadialEcho
      {...GYMCANDI_ECHO_CONFIG}
      paused={paused}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </RadialEcho>
  );
}
