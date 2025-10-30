"use client";

import React, { useEffect } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const insights = [
  { value: "Strong Growth", label: "Strong Growth" },
  { value: "Growth Leader: Tech", label: "Growth Leader: Tech" },
  { value: "High Profitablity", label: "High Profitablity" },
  { value: "Good Growth", label: "Good Growth" },
  { value: "Robust Expension", label: "Robust Expension" },
  { value: "Tech Sector Leader", label: "Tech Sector Leader" },
  { value: "Poor Expension", label: "Poor Expension" },
  { value: "Loss Making", label: "Loss Making" },
  { value: "Restructuring Phase", label: "Restructuring Phase" },
  { value: "Strategic  Pivot", label: "Strategic  Pivot" },
];

export default function MultiSelectWithChips({
  insightsHandler,
  selectedInsights,
}: {
  insightsHandler: (newInsight: any) => void;
  selectedInsights: string[];
}) {
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<string[]>([]);

  const toggleSelect = (value: string) => {
    setSelected((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  const removeChip = (value: string) => {
    setSelected((prev) => prev.filter((item) => item !== value));
  };

  useEffect(() => {
    insightsHandler(selected);
  }, [selected]);

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-1 mb-4">
        {selectedInsights.length === 0 && (
          <span className="text-muted-foreground">Select Key Insights...</span>
        )}
        {selectedInsights.map((value) => {
          const item = insights.find((f) => f.value === value);
          return (
            <span
              key={value}
              className="flex items-center gap-1 rounded-full bg-black text-white px-2 py-0.5 text-sm"
            >
              {item?.label}
              <X
                className="h-3 w-3 cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  removeChip(value);
                }}
              />
            </span>
          );
        })}
      </div>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            className="w-full justify-between"
          >
            <div className="flex flex-wrap gap-1">
              <span className="text-muted-foreground">
                Select Key Insights...
              </span>
            </div>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0">
          <Command>
            <CommandInput placeholder="Search framework..." />
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup>
              {insights.map((insight) => (
                <CommandItem
                  key={insight.value}
                  onSelect={() => toggleSelect(insight.value)}
                  className={cn(
                    "cursor-pointer",
                    selected.includes(insight.value) ? "bg-secondary" : ""
                  )}
                >
                  {insight.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
