import { Inter } from "next/font/google";
import './globals.css';
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import Header from "@/components/header";
import { ThemeProvider } from "@/components/theme-provider";
import { dark } from "@clerk/themes";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "AI Career Coach",
  description: "AI-powered tools to guide your professional journey.",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider
      appearance={{
        baseTheme: dark,
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="icon" href="/logo.png" sizes="any" type="image/png" />
        </head>
        <body
          className={`${inter.className} bg-background text-foreground transition-colors duration-300`}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* Header */}
            <Header />

            {/* Main content */}
            <main className="min-h-screen px-4 md:px-8 py-6 container mx-auto">
              {children}
            </main>

            {/* Toast Notifications */}
            <Toaster richColors />

            {/* Footer */}
            <footer className="bg-muted border-t border-border py-12 mt-16">
              <div className="container mx-auto px-4 text-center">
                <p className="text-sm text-muted-foreground">
                  Made with 💗 by <span className="font-semibold text-primary">Mohd Waris</span>
                </p>
                <div className="mt-4 flex justify-center gap-4 text-muted-foreground text-sm">
                 
                  
                </div>
              </div>
            </footer>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
