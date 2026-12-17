/** Pasta e peças sobrepostas. O traço segue a cor da marca em ambos os temas. */
export default function Ilustracao() {
  return (
    <svg viewBox="0 0 176 120" fill="none" aria-hidden="true" className="hidden w-36 shrink-0 text-brand-text lg:block">
      <g stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
        <path d="M24 93 12 28Q11 22 17 22H57L69 32H139L149 100H31Z" fill="rgb(var(--brand-tint))"/>
        <g transform="rotate(-9 76 52)">
          <rect x="38" y="13" width="77" height="83" rx="3" fill="rgb(var(--surface))"/>
          <path d="M49 25H87M49 32H76M49 44H102M49 51H94"/>
        </g>
        <g transform="rotate(8 105 47)">
          <path d="M70 9H125L140 24V93H70Z" fill="rgb(var(--surface))"/>
          <path d="M125 9V24H140M81 24H107M81 33H124M81 41H118"/>
        </g>
        <path d="M24 96 37 51Q38 47 43 47H157Q163 47 161 53L147 102Q146 106 141 106H31Q21 106 24 96Z"
          fill="rgb(var(--brand))" stroke="rgb(var(--brand))"/>
        <path d="M54 61H99M52 69H80M48 94H130" stroke="white" opacity=".85"/>
        <path d="M110 53 115 35C117 28 128 30 126 37L119 62C117 70 106 67 108 61L110 54"
          stroke="rgb(var(--warn))" strokeWidth="3"/>
      </g>
    </svg>
  );
}
