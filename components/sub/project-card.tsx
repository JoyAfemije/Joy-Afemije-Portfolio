import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";

type ProjectCardProps = {
  src: string;
  title: string;
  description: string;
  link: string;
  tags?: readonly string[];
  badge?: string;
  num?: string;
};

export const ProjectCard = ({
  src,
  title,
  description,
  link,
  tags = [],
  badge = "",
  num = "",
}: ProjectCardProps) => {
  return (
    <Link
      href={link}
      target="_blank"
      rel="noreferrer noopener"
      className="group relative overflow-hidden rounded-2xl flex flex-col transition-all duration-300
        bg-gradient-to-br from-[#1c1929] via-[#151515] to-[#0f0f0f]
        border border-[rgba(139,92,246,0.2)]
        hover:border-[rgba(139,92,246,0.55)]
        hover:shadow-[0_0_0_1px_rgba(139,92,246,0.2),0_0_35px_rgba(139,92,246,0.2),0_16px_48px_rgba(0,0,0,0.5)]
        hover:-translate-y-1.5"
    >
      {/* Image */}
      <div className="h-[190px] overflow-hidden shrink-0 relative">
        <Image
          src={src}
          alt={title}
          width={600}
          height={340}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        {/* Gradient overlay on image */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[rgba(21,21,21,0.2)] to-transparent pointer-events-none" />
        {/* Purple shimmer on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-[rgba(139,92,246,0.08)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Number + badge */}
        <div className="flex items-center gap-2">
          {num && (
            <span className="font-mono text-[0.68rem] text-[#444] tracking-[0.12em]">
              {num}
            </span>
          )}
          {badge && (
            <span className="font-mono text-[0.63rem] font-bold uppercase tracking-[0.1em] px-2 py-0.5 rounded-full bg-[rgba(139,92,246,0.15)] text-[#8b5cf6] border border-[rgba(139,92,246,0.4)]">
              {badge}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-[1.02rem] font-bold text-white leading-tight group-hover:text-[#a78bfa] transition-colors duration-200">
          {title}
        </h3>

        {/* Description */}
        <p className="text-[0.83rem] text-[#777] leading-[1.65] flex-1">
          {description}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-[rgba(139,92,246,0.07)] border border-[rgba(139,92,246,0.2)] rounded font-mono text-[0.66rem] text-[#8b5cf6]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <span className="font-mono text-[0.75rem] font-semibold text-[#8b5cf6] flex items-center gap-2 mt-1 group-hover:gap-3 transition-all duration-200">
          View Project
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[0.65rem]" />
        </span>
      </div>
    </Link>
  );
};
