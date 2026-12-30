import type { Metadata } from "next";
import DemoStage from "./DemoStage";

const PAGE_URL = "https://lucaseo.com/restaurant-booking-system/demo";
const TITLE = "Try the Restaurant Booking System | Live Demo by Lucaseo";
const DESCRIPTION =
  "Book a table as a guest and watch it land on the restaurant's screen. A working demo of the Delta Pala booking system, with no sign-up.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "website" },
};

export default function BookingDemoPage() {
  return <DemoStage />;
}
