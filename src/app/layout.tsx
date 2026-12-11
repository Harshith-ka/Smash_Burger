import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Double Good | Interactive 3D Smash Burger Builder & Meal Customizer',
  description:
    'Experience real-time tactile 3D burger crafting in a branded Double Good takeout box with physics squeeze bottles, sides, and dynamic thermal receipt.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-brand-black text-white antialiased overflow-hidden select-none font-sans">
        {children}
      </body>
    </html>
  );
}
