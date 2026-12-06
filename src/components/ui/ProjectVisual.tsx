import type { ProjectVisualKind } from '../../data/projects';

const labels: Record<ProjectVisualKind, string> = {
  water: 'Water control system illustration',
  materials: 'Material selection workflow illustration',
  lpg: 'Conceptual gas monitoring illustration',
  robotics: 'Robotics development illustration',
  cad: 'Mechanical design illustration',
  research: 'Solar research illustration',
  documents: 'Technical documentation illustration',
  portfolio: 'Interactive engineering portfolio illustration',
};

function VisualArtwork({ visual }: { visual: ProjectVisualKind }) {
  if (visual === 'water') {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={labels[visual]}>
        <path className="visual-line visual-line--muted" d="M40 238H480" />
        <rect className="visual-shape" x="352" y="78" width="104" height="150" rx="10" />
        <path className="visual-line" d="M352 118H456M376 78V52H314V134H242" />
        <circle className="visual-node" cx="236" cy="134" r="22" />
        <rect className="visual-shape" x="92" y="104" width="90" height="62" rx="9" />
        <path className="visual-line" d="M114 135H160M182 135H214M256 134H318M399 228V260H130V166" />
        <text x="110" y="94">LEVEL INPUT</text>
        <text x="356" y="68">WATER TANK</text>
        <text x="100" y="193">CONTROL FLOW</text>
      </svg>
    );
  }

  if (visual === 'materials') {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={labels[visual]}>
        <path className="visual-line visual-line--muted" d="M66 244H462M66 244V52" />
        <path className="visual-line" d="M68 206C136 198 134 142 206 150S282 92 346 108 404 74 458 64" />
        <circle className="visual-node" cx="136" cy="190" r="8" />
        <circle className="visual-node visual-node--alt" cx="206" cy="150" r="8" />
        <circle className="visual-node" cx="286" cy="122" r="8" />
        <circle className="visual-node visual-node--alt" cx="370" cy="97" r="8" />
        <rect className="visual-shape visual-shape--soft" x="340" y="178" width="116" height="48" rx="8" />
        <path className="visual-line visual-line--muted" d="M358 194H438M358 210H414" />
        <text x="74" y="38">ENGINEERING PROPERTIES</text>
        <text x="340" y="252">CANDIDATE MATERIALS</text>
      </svg>
    );
  }

  if (visual === 'lpg') {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={labels[visual]}>
        <path className="visual-line" d="M76 150L178 70 280 150V242H92V150M132 242V174H190V242" />
        <rect className="visual-shape" x="315" y="104" width="75" height="120" rx="20" />
        <path className="visual-line" d="M336 104V82H370V104M390 164H440V132" />
        <circle className="visual-node" cx="442" cy="116" r="17" />
        <path className="visual-line visual-line--muted" d="M280 174H316M333 136H372M333 192H372" />
        <text x="316" y="250">SENSING + ALERTS</text>
        <text x="96" y="270">HOUSEHOLD SAFETY CONCEPT</text>
      </svg>
    );
  }

  if (visual === 'robotics') {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={labels[visual]}>
        <rect className="visual-shape" x="194" y="86" width="132" height="74" rx="18" />
        <path className="visual-line" d="M218 160L190 220 164 250M302 160L330 220 358 248M220 94V58H300V94M180 218H216M304 218H340" />
        <circle className="visual-node" cx="228" cy="120" r="8" />
        <circle className="visual-node" cx="292" cy="120" r="8" />
        <path className="visual-line visual-line--muted" d="M80 86H142V130H194M326 130H380V86H444M142 130V208H194M380 130V208H326" />
        <circle className="visual-node visual-node--alt" cx="80" cy="86" r="6" />
        <circle className="visual-node visual-node--alt" cx="444" cy="86" r="6" />
        <text x="68" y="62">DEVELOPMENT PC</text>
        <text x="384" y="62">ROBOT LINK</text>
      </svg>
    );
  }

  if (visual === 'cad') {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={labels[visual]}>
        <path className="visual-line visual-line--muted" d="M70 238H448M104 262V50M70 222L104 238 134 222" />
        <path className="visual-line" d="M146 196L234 142 330 164 242 218Z" />
        <path className="visual-line" d="M146 196V108L234 56 234 142M234 56L330 80V164" />
        <path className="visual-line visual-line--alt" d="M180 176V132L213 112V157M267 150V104L300 112V158" />
        <path className="visual-line visual-line--muted" d="M146 215V245M330 180V245M146 242H330" />
        <text x="180" y="274">ENGINEERING GEOMETRY</text>
      </svg>
    );
  }

  if (visual === 'research') {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={labels[visual]}>
        <circle className="visual-node visual-node--sun" cx="410" cy="72" r="27" />
        <path className="visual-line visual-line--muted" d="M410 28V12M410 132V116M366 72H348M472 72H454M379 41L366 28M454 116L441 103M441 41L454 28M366 116L379 103" />
        <path className="visual-line" d="M76 180L326 154 356 230 102 256Z" />
        <path className="visual-line visual-line--muted" d="M128 174L153 248M188 168L214 241M249 162L276 235M99 210L342 184" />
        <path className="visual-line visual-line--alt" d="M95 142H344M109 128V156M330 128V156" />
        <text x="128" y="284">SOLAR DRYING STUDY</text>
      </svg>
    );
  }

  if (visual === 'documents') {
    return (
      <svg viewBox="0 0 520 300" role="img" aria-label={labels[visual]}>
        <path className="visual-line" d="M168 50H302L356 104V248H168Z" />
        <path className="visual-line visual-line--muted" d="M302 50V104H356M200 132H322M200 162H322M200 192H300M200 222H276" />
        <rect className="visual-shape visual-shape--soft" x="74" y="92" width="72" height="72" rx="12" />
        <path className="visual-line visual-line--alt" d="M96 128L108 140 128 115" />
        <text x="164" y="278">RESEARCH · REPORTS · LEARNING</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 520 300" role="img" aria-label={labels[visual]}>
      <circle className="visual-node visual-node--core" cx="260" cy="150" r="45" />
      <ellipse className="visual-orbit" cx="260" cy="150" rx="148" ry="62" />
      <ellipse className="visual-orbit visual-orbit--tilted" cx="260" cy="150" rx="188" ry="88" />
      <circle className="visual-node" cx="112" cy="150" r="10" />
      <circle className="visual-node visual-node--alt" cx="370" cy="105" r="10" />
      <circle className="visual-node" cx="320" cy="227" r="10" />
      <text x="260" y="157" textAnchor="middle">MLI</text>
    </svg>
  );
}

export function ProjectVisual({ visual }: { visual: ProjectVisualKind }) {
  return (
    <figure className={`project-illustration project-illustration--${visual}`}>
      <VisualArtwork visual={visual} />
      <figcaption className="project-illustration__note">{labels[visual]}</figcaption>
    </figure>
  );
}
