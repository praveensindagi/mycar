import './globals.css';
export const metadata = { title: 'Cockpit car launchers', description: 'Two launchers for Android car stereos.' };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500&family=Manrope:wght@400;600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
