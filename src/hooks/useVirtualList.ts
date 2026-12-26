import { useWindowVirtualizer } from "@tanstack/react-virtual";

interface IUseVirtualList {
  count: number;
  estimateSize?: number;
  overscan?: number;
}

export const useVirtualList = ({ count, estimateSize = 100, overscan = 10 }: IUseVirtualList) => {
  return useWindowVirtualizer({
    count,
    estimateSize: () => estimateSize,
    overscan,
  });
};
