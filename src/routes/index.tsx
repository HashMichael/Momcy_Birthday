import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const BirthdayExperience = lazy(() => import("@/components/site/BirthdayExperience"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday, Big Mummy — A Tribute Built With Love" },
      {
        name: "description",
        content:
          "An emotional, premium birthday tribute to Big Mummy — celebrating the woman whose love, faith, and sacrifice shaped my life.",
      },
      { property: "og:title", content: "Happy Birthday, Big Mummy" },
      {
        property: "og:description",
        content: "A heartfelt digital birthday experience for the woman who treated me like her own son.",
      },
    ],
  }),
  component: IndexPage,
});

function IndexPage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <BirthdayExperience />
    </Suspense>
  );
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 grid place-items-center bg-gradient-luxury">
      <div className="text-center">
        <div className="mx-auto mb-6 h-16 w-16 animate-flicker rounded-full bg-gradient-to-br from-amber-200 via-yellow-400 to-amber-600 shadow-[0_0_60px_oklch(0.78_0.15_75)]" />
        <p className="font-script text-3xl text-gradient-gold">Preparing something special…</p>
      </div>
    </div>
  );
}