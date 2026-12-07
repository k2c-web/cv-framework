import { Skills as SkillsProps } from "@/types/cv.types";
import { Title } from "../ui/Title";

export const Skills = ({ skills }: { skills: SkillsProps }) => (
  <section>
    <Title>Compétences clés</Title>
    <div className="mt-3 space-y-2 text-sm text-gray-700">
      {Object.entries(skills).map(([category, items]) => (
        <p key={category}>
          <span className="font-semibold text-gray-900">{category} :</span>{" "}
          {items.join(", ")}
        </p>
      ))}
    </div>
  </section>
);
