import SectionHeader from "@/components/SectionHeader";
import WorkGallery from "@/components/WorkGallery";
import { onCameraProjects } from "@/data/projects";

export default function OnCamera() {
  return (
    <section
      id="on-camera"
      aria-labelledby="on-camera-heading"
      className="scroll-mt-20 px-5 pt-16 sm:px-10 md:pt-24 lg:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <SectionHeader
          id="on-camera-heading"
          kicker="Content creator"
          meta={`${onCameraProjects.length} videos`}
          title="Talking head & on camera"
        >
          No AI presenter here. Reviews, explainers, and product
          content made for social media.
        </SectionHeader>
        <WorkGallery items={onCameraProjects} showFilters={false} />
      </div>
    </section>
  );
}
