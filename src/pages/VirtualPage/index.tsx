import { PageWrapper } from "@app/components/PageWrapper";
import { useVirtualList } from "@app/hooks/useVirtualList";

const items = Array.from({ length: 100000 }, (_, index) => ({
  id: index,
  title: `Element ${index + 1}`,
  description: `Element description ${index + 1}. Demo data for performance testing.`,
  category: "Demo",
  status: "Active",
}));

export const VirtualPage = () => {
  const virtualizer = useVirtualList({
    count: items.length,
    estimateSize: 110,
  });

  const virtualItems = virtualizer.getVirtualItems();

  return (
    <PageWrapper>
      <div
        style={{
          height: virtualizer.getTotalSize(),
          position: "relative",
        }}
      >
        {virtualItems.map((virtualItem) => {
          const item = items[virtualItem.index];

          return (
            <div
              key={item.id}
              data-index={virtualItem.index}
              ref={virtualizer.measureElement}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                padding: 16,
                marginBottom: 8,
                border: "1px solid #ccc",
                borderRadius: 8,
                transform: `translateY(${virtualItem.start}px)`,
              }}
            >
              <div>{item.title}</div>
              <div>{item.description}</div>

              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                <span>ID: {item.id}</span>
                <span>Category: {item.category}</span>
                <span>Status: {item.status}</span>
              </div>
            </div>
          );
        })}
      </div>
    </PageWrapper>
  );
};
