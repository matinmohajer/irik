import Image from "next/image";
import { CLIENT_LOGOS } from "@/lib/b2b-data";
import { isSvgPath } from "@/lib/image";

export function ClientLogosSection() {
  if (!CLIENT_LOGOS.length) return null;

  return (
    <div className="home-clients">
      <h3>برخی از مشتریان سازمانی</h3>
      <ul>
        {CLIENT_LOGOS.map(({ name, logo }) => (
          <li key={logo}>
            <Image src={logo} alt={name} width={160} height={80} unoptimized={isSvgPath(logo)} />
          </li>
        ))}
      </ul>
    </div>
  );
}
