import Image from 'next/image';

const Logo = ({ size = 32 }: { size?: number }) => (
  <Image 
    src="/LOGOTRANSIBERIA.JPG" 
    alt="Logotip de Transibèria Logistics" 
    width={size} 
    height={size}
  />
);

export default Logo;
