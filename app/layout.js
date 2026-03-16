import "./globals.css"

export const metadata = {
    title: "Todo App",
    description: "Your personal task calendar",
}

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className="bg-slate-950 text-white antialiased">
            {children}
            </body>
        </html>
    )
}
