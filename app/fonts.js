import { Cormorant_Garamond, Jost, JetBrains_Mono } from 'next/font/google';

export const displayFont = Cormorant_Garamond({ subsets: ['latin'], display: 'swap', variable: '--font-display', weight: ['300', '400', '500'] });
export const bodyFont = Jost({ subsets: ['latin'], display: 'swap', variable: '--font-body', weight: ['300', '400', '500'] });
export const monoFont = JetBrains_Mono({ subsets: ['latin'], display: 'swap', variable: '--font-mono', weight: ['400'] });
