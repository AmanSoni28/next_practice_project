import type { Metadata } from "next";
import "./globals.css";
import ClientProvider from "@/ClientProvider";
import UserContext from "@/context/UserContext";


export const metadata: Metadata = {
  title: "First Next Project",
  description: "my first full stack next.js project",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body >
        <ClientProvider>
          <UserContext>
            {children}
          </UserContext>
        </ClientProvider>
      </body>
    </html>
  );
}
