import { PageWrapper } from "@app/components/PageWrapper";

const items = Array.from({ length: 100000 }, (_, index) => ({
  id: index,
  title: `Element ${index + 1}`,
  description: `Element description ${index + 1}. Demo data for performance testing.`,
  category: "Demo",
  status: "Active",
}));

export const NonVirtualPage = () => {
  return (
    <PageWrapper>
      <div>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              width: "100%",
              padding: 16,
              marginBottom: 8,
              border: "1px solid #ccc",
              borderRadius: 8,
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
        ))}
      </div>
    </PageWrapper>
  );
};
