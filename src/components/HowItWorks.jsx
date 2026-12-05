import { STEPS } from "../constants";
import { Avatar, Container, Heading, Icon, LogoMark, Swoosh } from "./ui";

const redButton = "rounded-md bg-brand px-4 py-2 text-center text-xs font-bold text-white";

function ProfilePreview() {
  return (
    <div className="grid w-full justify-items-center gap-2.5">
      <p className="flex items-center gap-1.5 justify-self-start text-xs font-extrabold">
        <LogoMark className="h-5 w-5 text-[10px]" /> B-Smart
      </p>
      <img src="/img/profile.jpg" alt="" className="h-16 w-16 rounded-full object-cover" />
      <p className="text-sm font-bold">Create your profile</p>
      <p className="w-full rounded-md border border-line px-3 py-2 text-xs">Aditi Sharma</p>
      <p className="flex w-full items-center justify-between rounded-md border border-line px-3 py-2 text-xs">
        aditi.sharma <Icon name="check" className="h-4 w-4 text-green-700" />
      </p>
      <p className={`w-full ${redButton}`}>Create profile</p>
    </div>
  );
}

function ExplorePreview() {
  return (
    <div className="w-full">
      <div className="flex items-center gap-3">
        <Avatar n={3} className="h-12 w-12" />
        <p className="text-sm font-bold leading-tight">
          rhea.kapoor
          <small className="block text-[11px] font-medium text-muted">Fashion · Travel · Finds</small>
        </p>
      </div>
      <p className={`ml-auto mt-3 w-fit ${redButton}`}>Follow</p>
      <img src="/img/explore.jpg" alt="" className="mt-4 h-36 w-full rounded-lg object-cover" />
    </div>
  );
}

function ShopPreview() {
  return (
    <div className="w-full">
      <img src="/img/sneakers.jpg" alt="" className="h-40 w-full rounded-lg object-cover object-bottom" />
      <div className="flex gap-3 py-3">
        <Icon name="heart" filled className="h-5 w-5 text-brand" />
        <Icon name="chat" />
        <Icon name="send" />
        <Icon name="save" className="ml-auto h-5 w-5" />
      </div>
      <p className="text-xs font-semibold">Street Runner Sneakers</p>
      <div className="mt-1 flex items-center justify-between">
        <p className="text-sm font-extrabold">INR 2499</p>
        <p className={redButton}>Add to bag</p>
      </div>
    </div>
  );
}

const previews = [ProfilePreview, ExplorePreview, ShopPreview];

export default function HowItWorks() {
  return (
    <section id="how" className="py-16 md:py-24">
      <Container>
        <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <Heading>
              From hello
              <br />
              to checkout.
            </Heading>
            <Swoosh className="mt-1" />
          </div>
          <p className="max-w-[360px] text-muted">It's simple to get started, whether you're here to discover or to sell.</p>
        </div>

        <ol className="grid gap-10 md:grid-cols-3">
          {STEPS.map((s, i) => {
            const Preview = previews[i];
            return (
              <li key={s.title} className="reveal relative mx-auto flex w-full max-w-[360px] flex-col">
                <div aria-hidden="true" className="grid min-h-[290px] flex-1 items-center rounded-2xl border border-line bg-white p-5 shadow-card">
                  <Preview />
                </div>
                {i < STEPS.length - 1 && (
                  <Icon name="arrow" className="absolute -right-8 top-[130px] hidden h-6 w-6 text-brand md:block" />
                )}
                <h3 className="mt-5 flex items-center gap-3 text-lg font-extrabold">
                  <span className="rounded-md bg-brand-soft px-2 py-1 text-sm text-brand">0{i + 1}</span>
                  {s.title}
                </h3>
                <p className="mt-2 min-h-[48px] text-sm text-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
