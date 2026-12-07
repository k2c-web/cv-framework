export const Stack = ({ stack }: { stack: string[] }) => (
  <p className="mt-2 text-sm text-slate-600">
    <span className="font-semibold text-gray-900">Stack :</span>{" "}
    {stack.join(", ")}
  </p>
);
