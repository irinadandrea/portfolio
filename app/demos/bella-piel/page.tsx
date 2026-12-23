import type { Metadata } from "next";
import { BookingDemo } from "@/components/BookingDemo";

export const metadata: Metadata = {
  title: "Bella Piel Turnos | Demo de Irina D'Andrea",
  description: "Demo de reserva de turnos online para un centro de estética: horarios libres, descuentos y precio final.",
  alternates: { canonical: "/demos/bella-piel" },
};

export default function Page() {
  return <BookingDemo />;
}
