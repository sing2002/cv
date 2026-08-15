import Image from "next/image";
import { about, profile, stats } from "@/lib/data";
import { hasProfilePhoto, profilePhotoPath } from "@/lib/photo";

function StatItem({ value, label, color }: (typeof stats)[number]) {
  return (
    <div className="flex gap-3">
      <span
        className="w-1 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      <div>
        <p className="font-heading text-3xl font-semibold">{value}</p>
        <p className="text-sm text-muted">{label}</p>
      </div>
    </div>
  );
}

function ContactRow({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted">
      <span className="text-accent" aria-hidden>
        {icon}
      </span>
      <span>{children}</span>
    </div>
  );
}

export default function About() {
  const hasPhoto = hasProfilePhoto();

  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-16">
      <div className="grid gap-12 sm:grid-cols-2 sm:items-center">
        <div className="relative mb-8 sm:mb-0">
          <div className="aspect-4/5 overflow-hidden rounded-2xl border border-border bg-surface">
            {hasPhoto ? (
              <Image
                src={profilePhotoPath}
                alt={profile.name}
                width={500}
                height={625}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-4xl font-heading font-semibold text-muted">
                {profile.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
            )}
          </div>

          <div className="absolute right-4 -bottom-6 left-4 flex items-center justify-between gap-4 rounded-xl border border-border bg-background p-4 shadow-lg sm:right-8 sm:left-8">
            <div>
              <p className="text-sm font-semibold">Get Curriculum Vitae</p>
              <p className="text-xs text-muted">
                Learn more about my story and experience.
              </p>
            </div>
            <a
              href={about.cvHref}
              download
              className="shrink-0 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              Download PDF
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium tracking-widest text-muted uppercase">
            Hi, I&apos;m
          </p>
          <h1 className="font-heading text-3xl leading-[0.95] font-semibold tracking-tight uppercase sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-1 text-sm text-muted">{profile.role}</p>

          <div className="mt-4 flex flex-col gap-1.5">
            <ContactRow icon="☏">{profile.phone}</ContactRow>
            <ContactRow icon="✉">{profile.email}</ContactRow>
            <ContactRow icon="⌖">{profile.location}</ContactRow>
          </div>

          <h2 className="font-heading mt-8 text-3xl font-semibold tracking-tight">
            About me
          </h2>
          <div className="mt-4 space-y-3">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
            {stats.map((stat) => (
              <StatItem key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
