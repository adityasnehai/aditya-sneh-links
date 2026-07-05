import { ArrowUpRight, FileText, Github, Linkedin } from "lucide-react";
import resumePdf from "@/assets/Aditya_Sneh_Resume.pdf";
import headshot from "@/assets/aditya_sneh_headshot.png";

const selectedWork = [
  {
    label: "EDMS",
    href: "https://edms-rag.vercel.app/",
    description: "multimodal RAG for document Q&A",
  },
  {
    label: "FinMem",
    href: "https://finmem.vercel.app/",
    description: "financial research assistant",
  },
  {
    label: "Research papers",
    href: "https://arxiv.org/search/cs?searchtype=author&query=Sneh,+A",
    description: "5 AI/ML papers",
  },
];

const links = [
  {
    label: "Resume",
    href: resumePdf,
    icon: FileText,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aditya-sneh/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/adityasnehai",
    icon: Github,
  },
  {
    label: "Research papers",
    href: "https://arxiv.org/search/cs?searchtype=author&query=Sneh,+A",
    icon: ArrowUpRight,
  },
];

export default function App() {
  return (
    <main className="min-h-screen bg-[#f6f2ea] text-[#111111]">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-12 sm:px-10 lg:px-12">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div className="max-w-2xl">
            <div className="flex flex-wrap gap-3">
              <a
                href={resumePdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-3 text-sm font-medium text-white transition-transform duration-200 hover:-translate-y-0.5"
              >
                Resume
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://aditya-sneh-portfolio.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-5 py-3 text-sm font-medium text-[#111111] transition-colors duration-200 hover:border-black/20 hover:bg-white"
              >
                Portfolio
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <h1 className="mt-8 text-5xl font-semibold tracking-[-0.06em] text-[#111111] sm:text-6xl lg:text-7xl">
              Aditya Sneh
            </h1>

            <p className="mt-4 text-base font-medium uppercase tracking-[0.32em] text-black/52 sm:text-lg">
              AI Engineer and Research
            </p>

            <p className="mt-8 max-w-xl text-base leading-8 text-black/70 sm:text-lg">
              I build AI, computer vision, ML systems, and research-driven products.
            </p>

            <div className="mt-10">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/45">
                What I am proud of
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {selectedWork.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-16 items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white/70 px-4 py-3 text-left text-sm font-medium text-[#111111] transition-colors duration-200 hover:border-black/20 hover:bg-white"
                  >
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold">{item.label}</span>
                      <span className="mt-1 block text-xs font-normal leading-5 text-black/45">
                        {item.description}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-black/45 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/45">
                Links
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {links.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-medium text-[#111111] transition-colors duration-200 hover:border-black/20 hover:bg-white"
                    >
                      <Icon className="h-4 w-4" />
                      {link.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -left-12 -top-10 h-32 w-32 rounded-full bg-[#c9b79d]/30 blur-3xl" />
              <div className="absolute -right-12 bottom-2 h-40 w-40 rounded-full bg-[#9fb0c3]/20 blur-3xl" />
              <div className="relative mx-auto w-fit">
                <img
                  src={headshot}
                  alt="Aditya Sneh"
                  className="h-[300px] w-[300px] rounded-full object-cover object-top sm:h-[360px] sm:w-[360px] lg:h-[410px] lg:w-[410px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
