interface StepNumberProps {
  number: string;
  className?: string;
}

const DIGIT_PATHS: Record<string, string> = {
  "01": "M 41 13 L 49 5.5 V 38.5 M 40 38.5 H 58",
  "02": "M 37.5 13 C 37.5 8 42 5.5 48 5.5 C 54 5.5 58.5 9 58.5 14.5 C 58.5 19.8 54 23.2 47.5 28 L 37.5 38.5 H 59.5",
  "03": "M 38 10.5 C 40 7 43.8 5.5 48.5 5.5 C 54.2 5.5 58.2 8.8 58.2 13.5 C 58.2 17.8 54.8 20.8 49.5 21.5 M 44.5 21.5 H 49.5 C 55.2 22 59.2 25.4 59.2 30.5 C 59.2 35.6 54.5 38.5 48.2 38.5 C 43 38.5 39 36.6 37 33.2",
  "04": "M 53.5 38.5 V 5.5 L 36.5 28 H 59.5",
  "05": "M 57.5 5.5 H 39.5 L 38 20.5 C 40.5 18.5 44 17.5 48 17.5 C 54.5 17.5 59 21.8 59 28 C 59 34.4 54 38.5 47.2 38.5 C 42.2 38.5 38.5 36.6 36.5 33.2",
  "06": "M 56.5 9 C 54.5 6.5 51.5 5.5 47.5 5.5 C 39.5 5.5 36 12.2 36 22.5 C 36 33 40.5 38.5 48 38.5 C 54.8 38.5 59 34.2 59 28.2 C 59 22.3 55.4 18.5 49.5 18.5 C 43.8 18.5 40.3 21.7 39 26.2",
  "07": "M 36 5.5 H 59.5 L 43 38.5",
  "08": "M 47.5 5.5 C 40.5 5.5 36.5 9.2 36.5 14.7 C 36.5 20.2 40.8 22 47.5 22 C 54.2 22 58.5 20.2 58.5 14.7 C 58.5 9.2 54.5 5.5 47.5 5.5 Z M 47.5 22 C 40.5 22 36.5 25.4 36.5 30.1 C 36.5 35.4 40.7 38.5 47.5 38.5 C 54.3 38.5 58.5 35.4 58.5 30.1 C 58.5 25.4 54.5 22 47.5 22 Z",
};

export default function StepNumber({ number, className = "h-9" }: StepNumberProps) {
  const gradId = `orvix-step-grad-${number}`;
  const digitPath = DIGIT_PATHS[number] ?? DIGIT_PATHS["01"];

  return (
    <svg viewBox="0 0 66 44" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="60" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="50%" stopColor="#0175ED" />
          <stop offset="100%" stopColor="#3898FF" />
        </linearGradient>
      </defs>
      <path d="M 16 5.5 H 18 C 24 5.5 28 10 28 16.5 V 27.5 C 28 34 24 38.5 18 38.5 H 16 C 10 38.5 6 34 6 27.5 V 16.5 C 6 10 10 5.5 16 5.5 Z" stroke={`url(#${gradId})`} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 12.5 27.5 L 21.5 16.5" stroke="#60A5FA" strokeOpacity="0.65" strokeWidth="2.2" strokeLinecap="round" />
      <path d={digitPath} stroke={`url(#${gradId})`} strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
