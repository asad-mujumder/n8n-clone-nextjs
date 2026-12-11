import { Input } from '@/components/ui/input';
import { SearchIcon } from 'lucide-react';

type EntitySearchProps = {
  value: string;
  setValue: (_value: string) => void;
  placeholder?: string;
};
const EntitySearch = ({ value, setValue, placeholder }: EntitySearchProps) => {
  return (
    <div className="my-2 flex justify-end">
      <div className="relative flex w-full items-center sm:max-w-72">
        <SearchIcon size={14} className="absolute left-1.5" />
        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className="h-9 pl-6"
        />
      </div>
    </div>
  );
};

export default EntitySearch;
