
export default function ProjectsLoading() {
  return (
    <main className="min-h-screen">
      <div className="about-container">
        <section
          className="pb-24 pt-[clamp(64px,10vw,132px)] max-[760px]:pb-16 max-[760px]:pt-16"
          aria-busy="true"
          aria-live="polite"
          aria-label="Loading projects"
        >
          {/* Screen-reader announcement */}
          <span className="sr-only">Loading projects...</span>

          {/* Hero skeleton */}
          <header className="mb-16 max-w-[1000px] max-[760px]:mb-12">
            <div className="mb-7 h-3 w-28 animate-pulse rounded-sm bg-white/10" />

            <div className="space-y-3">
              <div className="h-[clamp(48px,9vw,100px)] w-[min(680px,90%)] animate-pulse rounded-md bg-white/[0.07]" />
              <div className="h-[clamp(48px,9vw,100px)] w-[min(420px,65%)] animate-pulse rounded-md bg-white/[0.07]" />
            </div>

            <div className="mt-9 max-w-[570px] space-y-3">
              <div className="h-3 w-full animate-pulse rounded-sm bg-white/[0.07]" />
              <div className="h-3 w-[88%] animate-pulse rounded-sm bg-white/[0.07]" />
            </div>
          </header>

          {/* Archive heading skeleton */}
          <div className="flex min-h-[54px] items-center justify-between border-y border-white/[0.12]">
            <div className="h-3 w-28 animate-pulse rounded-sm bg-white/10" />
            <div className="h-3 w-16 animate-pulse rounded-sm bg-white/10" />
          </div>

          {/* Project card skeletons */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 pt-8 max-[760px]:grid-cols-1 max-[760px]:gap-y-9">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="min-w-0"
                aria-hidden="true"
              >
                {/* Project image */}
                <div className="aspect-[16/10] w-full animate-pulse bg-white/[0.07]" />

                {/* Project information */}
                <div className="flex items-center justify-between gap-4 pt-5">
                  <div className="h-3 w-24 animate-pulse rounded-sm bg-white/10" />
                  <div className="h-3 w-12 animate-pulse rounded-sm bg-white/[0.06]" />
                </div>

                <div className="mt-4 h-7 w-[65%] animate-pulse rounded-sm bg-white/[0.09]" />

                <div className="mt-3 space-y-2">
                  <div className="h-2.5 w-full animate-pulse rounded-sm bg-white/[0.06]" />
                  <div className="h-2.5 w-[78%] animate-pulse rounded-sm bg-white/[0.06]" />
                </div>

                {/* Technology indicators */}
                <div className="mt-5 flex gap-2">
                  <div className="h-5 w-14 animate-pulse rounded-sm bg-white/[0.07]" />
                  <div className="h-5 w-16 animate-pulse rounded-sm bg-white/[0.07]" />
                  <div className="h-5 w-12 animate-pulse rounded-sm bg-white/[0.07]" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
