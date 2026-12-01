import { BellAlertIcon, FunnelIcon, UsersIcon } from "@heroicons/react/24/outline";
import { ButtonLink } from "@/components/ui/button";

const features = [
  {
    name: "Everyone in one place",
    description: "Contacts and the companies they work at, with every note, call and meeting on their page.",
    icon: UsersIcon,
  },
  {
    name: "A pipeline you can read at a glance",
    description: "Deals move from Lead to Won on a simple board, with the open value of each stage on top.",
    icon: FunnelIcon,
  },
  {
    name: "Follow-ups that don't slip",
    description: "Set a reminder on any contact or deal. Closely emails you the morning it's due.",
    icon: BellAlertIcon,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 py-20 text-center lg:py-28">
        <h1 className="text-4xl font-semibold tracking-tight text-balance text-zinc-900 sm:text-5xl">
          The CRM for teams too small for a CRM
        </h1>
        <p className="max-w-xl text-lg/8 text-pretty text-zinc-600">
          Closely keeps your contacts, deals and follow-ups in one place, without the setup. Sign in with
          Google and you&apos;re working in a minute.
        </p>
        <div className="flex gap-3">
          <ButtonLink href="/sign-in">Start your 14-day trial</ButtonLink>
          <ButtonLink href="/pricing" variant="secondary">
            See pricing
          </ButtonLink>
        </div>
      </section>
      <section className="bg-zinc-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 md:grid-cols-3 lg:px-8">
          {features.map((feature) => (
            <div key={feature.name} className="flex flex-col gap-3">
              <feature.icon className="size-6 text-brand-600" aria-hidden="true" />
              <h2 className="text-base font-semibold text-zinc-900">{feature.name}</h2>
              <p className="text-sm/6 text-zinc-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
