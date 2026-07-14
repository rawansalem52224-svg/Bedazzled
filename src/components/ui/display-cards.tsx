"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

interface DisplayCardProps {
  className?: string;
  icon?: React.ReactNode;
  title?: string;
  description?: string;
  date?: string;
  iconClassName?: string;
  titleClassName?: string;
  href?: string;
}

function DisplayCard({
  className,
  icon = <Sparkles className="size-4 text-berry-600" />,
  title = "Featured",
  description = "Discover amazing content",
  date = "Just now",
  iconClassName = "text-berry-600",
  titleClassName = "text-berry-600",
  href,
}: DisplayCardProps) {
  const cardClassName = cn(
    "relative flex h-36 w-72 sm:w-[22rem] -skew-y-[8deg] select-none flex-col justify-between rounded-xl border-2 border-plum-100 bg-plum-50/70 backdrop-blur-sm px-4 py-3 transition-all duration-700 after:absolute after:-right-1 after:top-[-5%] after:h-[110%] after:w-[20rem] after:bg-gradient-to-l after:from-ivory after:to-transparent after:content-[''] hover:border-berry-600/30 hover:bg-plum-50 [&>*]:flex [&>*]:items-center [&>*]:gap-2",
    href && "cursor-pointer",
    className
  );

  const content = (
    <>
      <div>
        <span className={cn("relative inline-block rounded-full bg-white p-1", iconClassName)}>
          {icon}
        </span>
        <p className={cn("text-lg font-bold font-heading", titleClassName)}>{title}</p>
      </div>
      <p className="truncate text-sm text-plum-900/80">{description}</p>
      <p className="text-xs text-plum-900/50">{date}</p>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cardClassName}>
        {content}
      </Link>
    );
  }

  return <div className={cardClassName}>{content}</div>;
}

interface DisplayCardsProps {
  cards?: DisplayCardProps[];
}

export default function DisplayCards({ cards }: DisplayCardsProps) {
  const defaultCards = [
    {
      className: "[grid-area:stack] hover:-translate-y-10 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-plum-100 before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-ivory/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
      className: "[grid-area:stack] translate-x-6 translate-y-10 sm:translate-x-16 hover:-translate-y-1 before:absolute before:w-[100%] before:outline-1 before:rounded-xl before:outline-plum-100 before:h-[100%] before:content-[''] before:bg-blend-overlay before:bg-ivory/50 grayscale-[100%] hover:before:opacity-0 before:transition-opacity before:duration-700 hover:grayscale-0 before:left-0 before:top-0",
    },
    {
      className: "[grid-area:stack] translate-x-10 translate-y-20 sm:translate-x-32 hover:translate-y-10",
    },
  ];

  const displayCards = cards || defaultCards;

  return (
    <div className="grid [grid-template-areas:'stack'] place-items-center opacity-100 animate-in fade-in-0 duration-700">
      {displayCards.map((cardProps, index) => (
        <DisplayCard key={index} {...cardProps} />
      ))}
    </div>
  );
}
