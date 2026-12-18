import Image from "next/image";
import Link from "next/link";

const Logo = () => {
  return (
    <Link
      href="/"
      aria-label="JobFinder home"
      className="inline-flex shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
    >
      <Image
        src="/logo.png"
        alt="JobFinder"
        width={150}
        height={50}
        priority
        className="h-10 w-auto object-contain"
      />
    </Link>
  );
};

export default Logo;
