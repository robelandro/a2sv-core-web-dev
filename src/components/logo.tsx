import Image from "next/image";

export function CompanyLogo() {
  return (
    <Image
      src="/logo.svg"
      alt="FoodWagen Logo"
      width={100}
      height={100}
      className="w-8 h-8"
    />
  );
}
