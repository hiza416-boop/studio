import Image from 'next/image';

const Logo = ({ size = 32 }: { size?: number }) => (
  <Image 
    src="/Transibèria__1_-removebg-preview.HCHAMZAAJ (1).png" 
    alt="Logotip de Transibèria Logistics" 
    width={size} 
    height={size}
  />
);

export default Logo;
