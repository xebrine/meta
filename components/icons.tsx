import { XEBRINE_LOGO_PATH, XEBRINE_LOGO_VIEW_BOX } from '../utils/logo';

export interface IconProps {
  size?: number;
}

function Svg({ size = 20, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill="currentColor"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const CopyrightIcon = ({ size = 20 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" role="img" aria-label="Copyright">
    <path d="M10,16h4q0.43,0 0.71-0.29T15,15V13H13v1H11V10h2v1h2V9q0-0.43-0.29-0.71T14,8H10Q9.58,8 9.29,8.29T9,9v6q0,0.42 0.29,0.71Q9.58,16 10,16Zm2,6q-2.07,0-3.9-0.79q-1.82-0.79-3.17-2.14Q3.58,17.73 2.79,15.9T2,12Q2,9.92 2.79,8.1Q3.58,6.27 4.93,4.93Q6.28,3.57 8.1,2.79Q9.93,2 12,2t3.9,0.79t3.17,2.14q1.35,1.35 2.14,3.17Q22,9.92 22,12t-0.79,3.9t-2.14,3.17q-1.35,1.35-3.17,2.14T12,22Zm0-2q3.35,0 5.68-2.32T20,12T17.68,6.32T12,4T6.33,6.32T4,12t2.33,5.68T12,20Zm0-8Z" />
  </svg>
);

export const DownloadIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z" />
  </Svg>
);

export const ExternalLinkIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m256-240-56-56 384-384H240v-80h480v480h-80v-344L256-240Z" />
  </Svg>
);

export const CloseIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z" />
  </Svg>
);

export const MenuIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" />
  </Svg>
);

export const UpIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M440-160v-487L216-423l-56-57 320-320 320 320-56 57-224-224v487h-80Z" />
  </Svg>
);

export const LogoIcon = ({ size = 20 }: IconProps) => (
  <svg width={size} height={size} viewBox={XEBRINE_LOGO_VIEW_BOX} fill="currentColor" aria-hidden="true">
    <path d={XEBRINE_LOGO_PATH} />
  </svg>
);
