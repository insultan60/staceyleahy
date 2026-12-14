type Props = { className?: string; title?: string };

/** Olive Archway "L" mark: an arch with an L cut out (cut-out shows the background). */
export const ARCH_PATH = "M0 662V318A318 318 0 0 1 636 318V662Z M231 219V482H438V384H320V219Z";

export default function ArchMark({ className = "", title }: Props) {
  return (
    <svg viewBox="0 0 636 662" className={className} fill="currentColor" fillRule="evenodd"
      role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path d={ARCH_PATH} />
    </svg>
  );
}
