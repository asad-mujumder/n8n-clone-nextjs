import Image from 'next/image';

const Empty = () => {
  return (
    <Image
      alt="empty"
      src="/images/common/empty.svg"
      width={100}
      height={100}
      className="sm:h-32 sm:w-32 lg:h-40 lg:w-40"
    />
  );
};

export default Empty;
