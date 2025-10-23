import { useEffect, useState } from "react";
import { Table, Tag, Typography, Rate } from "antd";
import type { TableProps } from "antd";

interface DataType {
  key: string;
  name: string;
  age: number;
  address: string;
  tags: string[];
}

const tagColors = [
  "magenta",
  "red",
  "volcano",
  "orange",
  "gold",
  "lime",
  "green",
  "cyan",
  "blue",
  "geekblue",
  "purple",
];

const columns: TableProps<DataType>["columns"] = [
  {
    title: "Name",
    dataIndex: "title",
    key: "title",
  },
  {
    title: "Description",
    dataIndex: "description",
    key: "description",
    render: (text) => (
      <Typography.Paragraph
        ellipsis={{ rows: 2, expandable: true, symbol: "more" }}
      >
        {text}
      </Typography.Paragraph>
    ),
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    render: (price) => `$${price}`,
  },
  {
    title: "Tags",
    key: "tags",
    dataIndex: "tags",
    render: (_, { tags }) => (
      <>
        {tags.map((tag) => {
          const color = tagColors[Math.floor(Math.random() * tagColors.length)];
          return (
            <Tag color={color} key={tag}>
              {tag.toUpperCase()}
            </Tag>
          );
        })}
      </>
    ),
  },
  {
    title: "Rating",
    dataIndex: "rating",
    key: "rating",
    render: (rating) => (
      <Rate
        tooltips={new Array(5).fill(rating)}
        allowHalf
        disabled
        defaultValue={rating}
      />
    ),
  },
];

function Products() {
  const [listing, setListing] = useState({
    loading: false,
    data: [],
    total: 0,
  });

  const fetchData = async () => {
    setListing((prev) => ({ ...prev, loading: true }));
    try {
      const response = await fetch(`https://dummyjson.com/products`);
      const jsonData = await response.json();
      setListing({
        data: jsonData.products,
        total: jsonData.total,
        loading: false,
      });
    } catch (err) {
      console.error("Error fetching products:", err);
      setListing((prev) => ({ ...prev, loading: false }));
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Table<DataType>
      loading={listing.loading}
      columns={columns}
      dataSource={listing.data}
    />
  );
}

export default Products;
