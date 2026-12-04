import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/** The heading shared by the cards under a lesson, so they read as one set. */
export function LessonSectionHeading({
  icon: Icon,
  title,
  aside,
  description,
}: {
  icon: LucideIcon;
  title: string;
  aside?: ReactNode;
  description?: ReactNode;
}) {
  return (
    <div className="mb-4 space-y-1">
      <div className="flex items-center gap-2">
        <Icon className="size-5 text-primary" />
        <h2 className="text-xl font-semibold">{title}</h2>
        {aside && <div className="ml-auto">{aside}</div>}
      </div>
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  );
}
