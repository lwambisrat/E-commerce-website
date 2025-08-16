"use client";

import ClientWrapper from "./sharedcomponent/clientWrapper";
import LayoutClient from "./sharedcomponent/LayoutClient";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientWrapper>
          <LayoutClient>{children}</LayoutClient>
        </ClientWrapper>
      </body>
    </html>
  );
}