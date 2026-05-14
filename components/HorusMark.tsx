type Props = { className?: string };

export default function HorusMark({ className }: Props) {
  return (
    <img
      src="/logo-horus.svg"
      alt="HORUS FILMS — Gato com terceiro olho"
      className={className}
    />
  );
}
