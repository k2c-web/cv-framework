import "./globals.css";
import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import Providers from "./providers";

const instrumentSans = Instrument_Sans({
	variable: "--font-instrument-sans",
	weight: ["400", "500", "600", "700"],
	subsets: ["latin"],
	display: "swap",
});

const instrumentSerif = Instrument_Serif({
	variable: "--font-instrument-serif",
	weight: "400",
	subsets: ["latin"],
	display: "swap",
});

export const metadata: Metadata = {
	metadataBase: new URL("https://cv.kamil.dev"),
	title: {
		default: "Kamil - Senior Frontend Engineer",
		template: "%s | Kamil — Senior Frontend Engineer",
	},
	description:
		"CV interactif de Kamil, Senior Frontend Engineer spécialisé en React, Next.js, TypeScript et architectures modernes.",
	keywords: [
		"Kamil",
		"CV",
		"Senior Frontend Engineer",
		"React",
		"Next.js",
		"TypeScript",
		"Frontend",
		"Web Performance",
		"Architecture",
	],
	robots: {
		index: true,
		follow: true,
	},
	openGraph: {
		title: "Kamil — Senior Frontend Engineer",
		description:
			"CV interactif de Kamil, Senior Frontend Engineer spécialisé en React, Next.js, TypeScript et architectures modernes.",
		url: "https://cv.kamil.dev",
		siteName: "CV de Kamil",
		locale: "fr_FR",
		type: "website",
		images: [
			{
				url: "/og-image.png", // tu peux générer une image propre plus tard
				width: 1200,
				height: 630,
				alt: "CV de Kamil — Senior Frontend Engineer",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Kamil — Senior Frontend Engineer",
		description:
			"CV interactif de Kamil, Senior Frontend Engineer spécialisé en React, Next.js, TypeScript et architectures modernes.",
		images: ["/og-image.png"],
	},
	icons: {
		icon: "../assets/cv.png",
		shortcut: "../assets/cv.png",
		apple: "../assets/cv.png",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="fr"
			className={`${instrumentSans.variable} ${instrumentSerif.variable}`}
		>
			<body className="antialiased">
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
