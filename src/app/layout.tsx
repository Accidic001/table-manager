
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@/context/ThemeContext';
import './globals.css';
import StoreProvider from '@/store/provider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Dynamic Data Table Manager',
  description: 'Next.js + Redux + MUI Table Application',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        
         <StoreProvider>
            <ThemeProvider>
              <CssBaseline />
              {children}
            </ThemeProvider>
          </StoreProvider>
       
      </body>
    </html>
  );
}