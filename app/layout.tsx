import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '學院心理測驗',
  description: '找出你適合的學院',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-TW">
      <head>
        {/* 載入 Tailwind 和自訂動畫設定 */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
            tailwind.config = {
              theme: {
                extend: {
                  animation: {
                    blob: "blob 7s infinite",
                    "fade-in": "fadeIn 0.5s ease-out forwards",
                  },
                  keyframes: {
                    blob: {
                      "0%": { transform: "translate(0px, 0px) scale(1)" },
                      "33%": { transform: "translate(30px, -50px) scale(1.1)" },
                      "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
                      "100%": { transform: "translate(0px, 0px) scale(1)" },
                    },
                    fadeIn: {
                      "0%": { opacity: "0", transform: "translateY(10px)" },
                      "100%": { opacity: "1", transform: "translateY(0)" },
                    }
                  }
                }
              }
            }
          `,
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
