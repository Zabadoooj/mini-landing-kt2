import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FORMA — движение в своём ритме',
  description: 'Короткие тренировки, которые легко вписать в каждый день.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
