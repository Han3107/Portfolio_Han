import Image from "next/image";

export default function Logo({ size = 50 }: { size?: number }) {
  return (
    <Image
      src="/logo-ha.png"
      alt="Han Han logo"
      width={size}
      height={size}
      priority
      unoptimized
      className="logo-mark block object-contain"
      style={{ width: size, height: size }}
    />
  );
}
