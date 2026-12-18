import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerWrapperProps {
  children: ReactNode;
  className?: string;
}

const ContainerWrapper = ({ children, className }: ContainerWrapperProps) => {
  return (
    <div className={cn("container mx-auto px-5", className)}>{children}</div>
  );
};

export default ContainerWrapper;
