import Image from "next/image";

export const Header = ({ data }: { data: any }) => {
  return (
    <header className="flex items-center gap-8 text-slate-500">
      <div className="relative h-26 w-26 shrink-0 overflow-hidden rounded-[3px]">
        <Image
          src="/assets/photo.jpg"
          alt={data.name}
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="space-y-1">
        <h1 className="font-serif text-[2.25rem] leading-[1.02] tracking-tight text-gray-900">
          {data.name}
        </h1>
        <h2 className="text-lg font-medium tracking-tight text-accent-strong">
          {data.title}
        </h2>
        <p className="text-sm">
          {data.location} | {data.phone} | {data.email}
        </p>
        <div className="flex items-center gap-1 text-sm">
          <a href={data.linkedin} target="_blank" rel="noopener noreferrer">
            {data.linkedin}
          </a>
          |
          <a href={data.github} target="_blank" rel="noopener noreferrer">
            {data.github}
          </a>
        </div>
      </div>
    </header>
  );
};
