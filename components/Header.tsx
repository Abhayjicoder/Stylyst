import Link from "next/link";
import AnimatedLogo from "./AnimatedLogo";

const Header = () => {
  return (
    <Link href="/">
      <div className="flex items-center justify-start py-4 px-4 sm:px-6">
        <AnimatedLogo />
      </div>
    </Link>
  );
};

export default Header;
