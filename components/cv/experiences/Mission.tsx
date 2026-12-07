import { Mission as MissionType } from "@/types/cv.types";
import { Liste } from "../../ui/Liste";

export const Mission = ({ mission }: { mission: MissionType }) => (
  <div className="space-y-1.5 break-inside-avoid">
    <p className="font-semibold text-gray-900">{mission.company} :</p>
    <Liste items={mission.bullets || []} className="mt-2" />
  </div>
);
