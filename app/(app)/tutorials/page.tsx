"use client";

import Link from "next/link";
import PageHeader from "@/components/common/PageHeader";

const categories = [
  { name: "English alphabet", route: "/tutorials/english" },
  { name: "Urdu alphabet", route: "/tutorials/urdu" },
  { name: "Fruits", route: "/tutorials/fruits" },
  { name: "Geography", route: "/tutorials/geography" },
  { name: "Birds", route: "/tutorials/birds" },
  { name: "Colours", route: "/tutorials/colors" },
];

export default function TutorialsPage() {
  return (
    <>
      <PageHeader
        title="Video tutorials"
        description="Short clips grouped by category. Pick one to begin."
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.route}
            href={category.route}
            className="card-interactive block"
          >
            <h2 className="section-title text-base">{category.name}</h2>
          </Link>
        ))}
      </div>
    </>
  );
}
