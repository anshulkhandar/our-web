import 'react';

declare module 'react' {
  interface HTMLAttributes<T> {
    string?: string;
    'string-id'?: string;
    'string-lerp'?: string;
    'string-strength'?: string;
    'string-radius'?: string;
    'string-parallax'?: string;
    'string-position-strength'?: string;
    'string-max-offset'?: string;
    'string-rotation-strength'?: string;
    'string-rotation-max-angle'?: string;
  }
}

