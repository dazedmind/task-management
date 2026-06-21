import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../components/ui/dropdown-menu'

type FilterType = "all" | "active" | "inactive";

type SearchHeaderProps = {
  onNewTask: () => void;
  search: string;
  onSearch: (value: string) => void;
  filter: FilterType;
  onFilter: (value: FilterType) => void;
}

function SearchHeader({ onNewTask, search, onSearch, filter, onFilter }: SearchHeaderProps) {
  const filterLabel = {
    all: "All",
    active: "Active",
    inactive: "Inactive",
  };

  return (
    <div className='flex justify-between gap-2'>
      <span className='flex w-1/2 gap-2'>
        <Input
          placeholder="Type to search..."
          className='border-gray-100 border px-3'
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              {filterLabel[filter]} ▾
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className='bg-gray-800'>
            <DropdownMenuItem onClick={() => onFilter("all")}>All</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onFilter("active")}>Active</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onFilter("inactive")}>Inactive</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </span>
      <Button onClick={onNewTask} variant="default" className='bg-blue-500 text-white cursor-pointer'>
        Create New Task
      </Button>
    </div>
  )
}

export default SearchHeader