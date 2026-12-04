import { useState } from 'react';
import type { InputHTMLAttributes } from 'react';

type SenhaInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

function SenhaInput(props: SenhaInputProps) {
  const [visivel, setVisivel] = useState(false);

  return (
    <span className="password-input">
      <input {...props} type={visivel ? 'text' : 'password'} />
      <button
        aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
        aria-pressed={visivel}
        className="password-toggle"
        onClick={() => setVisivel((atual) => !atual)}
        type="button"
      >
        {visivel ? (
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7M9.9 5.2A10.8 10.8 0 0112 5c5.2 0 8.5 5.3 9 6.2a1.5 1.5 0 010 1.6 14 14 0 01-3.1 3.7M6.2 6.3a15.5 15.5 0 00-3.2 4.9 1.5 1.5 0 000 1.6C3.5 13.7 6.8 19 12 19c1.2 0 2.4-.3 3.4-.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="M2.8 12s3.2-6.2 9.2-6.2 9.2 6.2 9.2 6.2-3.2 6.2-9.2 6.2S2.8 12 2.8 12z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <circle cx="12" cy="12" r="2.8" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        )}
      </button>
    </span>
  );
}

export default SenhaInput;
