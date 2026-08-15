import { education, strengths, experience, hobbies } from "@/lib/data";

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-1.5 text-sm text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="text-accent">–</span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-heading text-lg font-medium tracking-wide uppercase">
        {title}
      </h3>
      <List items={items} />
    </div>
  );
}

export default function Background() {
  return (
    <section id="background" className="mx-auto max-w-4xl px-6 py-16">
      <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        <Block title="Education" items={education} />
        <Block title="Strength" items={strengths} />
        <Block title="Experience" items={experience} />
        <Block title="Hobby" items={hobbies} />
      </div>
    </section>
  );
}
