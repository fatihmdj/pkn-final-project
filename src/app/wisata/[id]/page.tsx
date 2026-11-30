import Link from "next/link";
import { notFound } from "next/navigation";
import { wisataSolo } from "@/data/wisata-solo";
import WisataDetail from "@/components/WisataDetail";

export async function generateStaticParams() {
  return wisataSolo.map((spot) => ({
    id: spot.id.toString(),
  }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const spot = wisataSolo.find((s) => s.id === Number(id));

  if (!spot) {
    notFound();
  }

  return <WisataDetail spot={spot} />;
}
