interface Props {
  company: string;
  role: string;
  period: string;
}

export const ExperienceHeader = ({ company, role, period }: Props) => (
  <div>
    <h4 className="text-lg font-semibold text-gray-900">{role}</h4>
    <p className="mt-0.5 leading-tight text-gray-500">
      <span className="font-medium text-gray-700">{company}</span>
      <span className="mx-1.5 text-slate-300">·</span>
      {period}
    </p>
  </div>
);
