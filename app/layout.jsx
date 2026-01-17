import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/Header";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

const fontInter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  title: "Docters Appointment App",
  description: "Connect with docters anytime, anytime",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
        theme: dark,
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <body className={`${fontInter.variable} antialiased `}>
          {/* theme provider */}

          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* <ThemeProvider
          attribute="class"
          defaultTheme="light" // Change "system" to "light"
          forcedTheme="light" // Add this to lock it to light mode
          enableSystem={false} // Set this to false
          disableTransitionOnChange
        > */}
            {/*header */}
            <Header />
            <main className="min-h-screen">{children}</main>
            {/*footer */}
            <footer className="bg-muted/50 py-4">
              <div className="container mx-auto px-4  text-grey-200 text-center">
                <p>© {new Date().getFullYear()} Devs. All rights reserved.</p>
              </div>
            </footer>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
