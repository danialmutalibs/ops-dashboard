import clsx from "clsx";

type BadgeVariant = "success" | "warning" | "error" | "info";

interface BadgeProps {
  label: string;
  variant: BadgeVariant;
}

export default function Badge({ label, variant }: BadgeProps) {
  const styles: Record<BadgeVariant, string> = {
    success: "bg-green-100 text-green-700",
    warning: "bg-yellow-100 text-yellow-700",
    error: "bg-red-100 text-red-700",
    info: "bg-blue-100 text-blue-700",
  };

  return (
    <span
      className={clsx(
        "rounded-full px-3 py-1 text-sm font-medium",
        styles[variant]
      )}
    >
      {label}
    </span>
  );
}
