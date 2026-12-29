import BlurFade from "@/components/magicui/blur-fade"
import { AppCard } from "@/components/app-card"
import { DATA } from "@/data/resume"
import { pageMetadata } from "@/lib/metadata";

const BLUR_FADE_DELAY = 0.04

export const metadata = pageMetadata({
  path: "/apps",
  title: "Apps",
  description:
    "Mobile apps by Sahil Gulihar for iOS and Android.",
});

function Apps() {
  return (
    <div>
      <section id="apps">
        <div className="w-full">
          <BlurFade delay={BLUR_FADE_DELAY * 11}>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2 pb-8">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Apps I&apos;ve built
                </h1>
                <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Mobile and native apps shipped to real users — from App Store
                  releases to personal experiments.
                </p>
              </div>
            </div>
          </BlurFade>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 max-w-[800px] mx-auto">
            {DATA.apps.map((app, id) => (
              <BlurFade key={app.title} delay={BLUR_FADE_DELAY * 12 + id * 0.05}>
                <AppCard
                  href={app.href}
                  title={app.title}
                  description={app.description}
                  dates={app.dates}
                  tags={app.technologies}
                  image={app.image}
                  video={app.video}
                  platform={app.platform}
                  links={app.links}
                />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Apps
