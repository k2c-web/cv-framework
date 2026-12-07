import { Header } from "./Header";
import { About } from "./About";
import { Skills } from "./Skills";
import { Experiences } from "./experiences/Experiences";
import { PreviousExperiences } from "./PreviousExperiences";
import { Education } from "./Education";
import { CVData } from "@/types/cv.types";

export default function Cv({
  education,
  profile,
  skills,
  experiences,
  previousExperiences,
}: CVData) {
  return (
    <main className="max-w-3xl mx-auto space-y-[22px] text-gray-800 main_container text-[15px]">
      <Header data={profile} />
      <About about={profile.about} />
      <Skills skills={skills} />
      <Experiences experiences={experiences} />
      <PreviousExperiences previousExperience={previousExperiences} />
      <Education education={education} />
      <footer className="flex items-baseline justify-between border-t border-slate-200 pt-3 text-[11px] text-slate-500">
        <span className="font-medium text-slate-600">
          {profile.name} · {profile.title}
        </span>
        <span>
          {profile.email} · {profile.linkedin}
        </span>
      </footer>
    </main>
  );
}
