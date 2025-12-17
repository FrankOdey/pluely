import { Input, Button } from "@/components";
import { Search, Filter } from "lucide-react";

interface JobFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;
}

export const JobFilters = ({ search, onSearchChange }: JobFiltersProps) => {
    return (
        <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder="Search jobs, companies..."
                    value={search}
                    onChange={(e) => onSearchChange(e.target.value)}
                    className="pl-9"
                />
            </div>
            <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filters
            </Button>
        </div>
    );
};
