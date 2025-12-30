import { cn } from "@/lib/utils";

function Wrapper({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto flex h-full w-full max-w-5xl flex-1 flex-col px-4",
        className,
      )}
      {...props}
    />
  );
}

export { Wrapper };
