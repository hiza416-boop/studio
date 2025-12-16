import Image from 'next/image';

const Logo = ({ size = 32 }: { size?: number }) => (
  <Image 
    src="/LOGOTRANSIBERIA.JPG" 
    alt="Logotip de Transibèria Logistics" 
    width={size} 
    height={size} 
    className={`h-${Math.round(size/4)} w-${Math.round(size/4)}`}
  />
);

export default Logo;
