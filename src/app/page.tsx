import { LabHeader } from '@/components/lab/LabHeader';
import { ExhibitionHero } from '@/components/lab/ExhibitionHero';
import { LabAboutAndGraph } from '@/components/lab/LabAboutAndGraph';
import { ProjectGallery } from '@/components/lab/ProjectGallery';
import { ExperienceLedger } from '@/components/lab/ExperienceLedger';
import { SpecimenAndJapan } from '@/components/lab/SpecimenAndJapan';
import { DossierContact } from '@/components/lab/DossierContact';
import { MagneticCursor } from '@/components/lab/MagneticCursor';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f0ece3] text-[#0e0e0d]">
      <MagneticCursor />
      <LabHeader />
      <main>
        <ExhibitionHero />
        <LabAboutAndGraph />
        <ProjectGallery />
        <ExperienceLedger />
        <SpecimenAndJapan />
        <DossierContact />
      </main>
    </div>
  );
}
