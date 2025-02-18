import Navbar from "@/components/Navbar";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div>
            <Navbar />
            <div className="h-16"></div>
            <div className="flex justify-center items-center min-h-screen bg-zinc-950">
                {children}

            </div>
        </div>
    );
}