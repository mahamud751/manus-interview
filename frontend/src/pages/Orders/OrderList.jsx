import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Group,
  Text,
  ActionIcon,
  Modal,
  TextInput,
  NumberInput,
  Stack,
  Select,
  Card,
  Divider,
  Badge,
  Paper,
  Title,
  ThemeIcon,
  Box,
  Center,
  Avatar,
  ScrollArea,
  HoverCard,
  rem,
  Flex,
  RingProgress,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  IconEye,
  IconPlus,
  IconShoppingCart,
  IconUser,
  IconMail,
  IconPhone,
  IconCurrencyTaka,
  IconTag,
  IconCalendar,
  IconTrash,
  IconCheck,
  IconX,
} from "@tabler/icons-react";
import dayjs from "dayjs";
import { apiGet, apiPost } from "../../utils/api";

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [opened, setOpened] = useState(false);
  const [viewOrder, setViewOrder] = useState(null);
  const [products, setProducts] = useState([]);
  const [promotions, setPromotions] = useState([]);

  const [formData, setFormData] = useState({
    userId: 1,
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    items: [],
  });

  const [cartItem, setCartItem] = useState({
    productId: "",
    quantity: 1,
    unitPrice: 0,
    promotionId: "",
  });

  useEffect(() => {
    fetchOrders();
    fetchProducts();
    fetchPromotions();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await apiGet("/orders");
      const data = await res.json();
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      notifications.show({
        title: "Error",
        message: "Failed to load orders",
        color: "red",
      });
    }
  };

  const fetchProducts = async () => {
    try {
      const res = await apiGet("/products");
      const data = await res.json();
      const enabled = data.filter((p) => p.enabled);
      setProducts(enabled);
    } catch (err) {
      notifications.show({
        title: "Error",
        message: "Failed to load products",
        color: "red",
      });
    }
  };

  const fetchPromotions = async () => {
    try {
      const res = await apiGet("/promotions");
      const data = await res.json();
      const enabled = data.filter((p) => p.enabled);
      setPromotions(enabled);
    } catch (err) {
      notifications.show({
        title: "Error",
        message: "Failed to load promotions",
        color: "red",
      });
    }
  };

  const handleCreate = async () => {
    if (
      !formData.customerName ||
      !formData.customerEmail ||
      formData.items.length === 0
    ) {
      notifications.show({
        title: "Invalid",
        message: "Fill customer info and add at least one item",
        color: "red",
      });
      return;
    }

    try {
      await apiPost("/orders", formData);
      notifications.show({
        title: "Success!",
        message: "Order created successfully",
        color: "green",
      });
      fetchOrders();
      setOpened(false);
      setFormData({
        userId: 1,
        customerName: "",
        customerEmail: "",
        customerPhone: "",
        items: [],
      });
      setCartItem({
        productId: "",
        quantity: 1,
        unitPrice: 0,
        promotionId: "",
      });
    } catch (err) {
      notifications.show({
        title: "Error",
        message: "Failed to create order",
        color: "red",
      });
    }
  };

  const handleAddToCart = () => {
    if (!cartItem.productId) {
      notifications.show({
        title: "Required",
        message: "Please select a product",
        color: "orange",
      });
      return;
    }

    const product = products.find((p) => p.id === parseInt(cartItem.productId));
    if (!product) return;

    const newItem = {
      productId: product.id,
      quantity: Number(cartItem.quantity),
      unitPrice: product.price,
      promotionId: cartItem.promotionId ? parseInt(cartItem.promotionId) : null,
    };

    setFormData((prev) => ({ ...prev, items: [...prev.items, newItem] }));
    setCartItem({ productId: "", quantity: 1, unitPrice: 0, promotionId: "" });
    notifications.show({
      title: "Added",
      message: `${product.name} ×${newItem.quantity} added to order`,
      color: "teal",
    });
  };

  const handleRemoveFromCart = (index) => {
    setFormData((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  const calculateSubtotal = () =>
    formData.items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const calculateGrandTotal = () => calculateSubtotal(); // Backend handles discount logic

  const productOptions = products.map((p) => ({
    value: p.id.toString(),
    label: `${p.name} - ${p.price.toLocaleString()} Tk`,
  }));

  const promotionOptions = [
    { value: "", label: "No Promotion" },
    ...promotions.map((p) => ({
      value: p.id.toString(),
      label: `${p.title} (${
        p.type === "PERCENTAGE" ? `${p.percentage}%` : `${p.fixedAmount} Tk`
      } off)`,
    })),
  ];

  return (
    <Box p={{ base: "md", sm: "xl" }} bg="gray.0" mih="100vh">
      <Paper radius="xl" shadow="lg" p="xl" withBorder>
        {/* Header */}
        <Group justify="space-between" align="center" mb="xl">
          <Group>
            <ThemeIcon
              size={56}
              radius="xl"
              variant="gradient"
              gradient={{ from: "orange", to: "red" }}
            >
              <IconShoppingCart size={32} />
            </ThemeIcon>
            <div>
              <Title order={2} fw={800} c="dark">
                Order Management
              </Title>
              <Text c="dimmed">Create and view customer orders</Text>
            </div>
          </Group>
          <Button
            leftSection={<IconPlus size={20} />}
            onClick={() => setOpened(true)}
            size="lg"
            radius="xl"
            variant="gradient"
            gradient={{ from: "orange", to: "red" }}
          >
            Create New Order
          </Button>
        </Group>

        {/* Orders Table */}
        <Table
          verticalSpacing="md"
          highlightOnHover
          withTableBorder
          withColumnBorders
          striped
        >
          <Table.Thead>
            <Table.Tr bg="orange.1">
              <Table.Th>Order ID</Table.Th>
              <Table.Th>Customer</Table.Th>
              <Table.Th>Email</Table.Th>
              <Table.Th ta="center">Items</Table.Th>
              <Table.Th ta="right">Subtotal</Table.Th>
              <Table.Th ta="right">Discount</Table.Th>
              <Table.Th ta="right">Total</Table.Th>
              <Table.Th>Date</Table.Th>
              <Table.Th>View</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {orders.length === 0 ? (
              <Table.Tr>
                <Table.Td colSpan={9}>
                  <Center py="xl" c="dimmed">
                    <Stack align="center" gap="xs">
                      <IconShoppingCart size={48} stroke={1} opacity={0.3} />
                      <Text size="lg">No orders yet</Text>
                      <Text size="sm">
                        Create your first order using the button above
                      </Text>
                    </Stack>
                  </Center>
                </Table.Td>
              </Table.Tr>
            ) : (
              orders.map((order) => (
                <Table.Tr key={order.id} _hover={{ bg: "orange.0" }}>
                  <Table.Td fw={700}>#{order.id}</Table.Td>
                  <Table.Td>
                    <Group gap="xs">
                      <IconUser size={16} />
                      {order.customerName}
                    </Group>
                  </Table.Td>
                  <Table.Td c="dimmed">{order.customerEmail}</Table.Td>
                  <Table.Td ta="center">
                    <Badge color="orange" variant="light">
                      {order.items.length}
                    </Badge>
                  </Table.Td>
                  <Table.Td ta="right">
                    {order.subtotal?.toLocaleString()} Tk
                  </Table.Td>
                  <Table.Td ta="right" c="red">
                    - {order.totalDiscount?.toLocaleString()} Tk
                  </Table.Td>
                  <Table.Td ta="right" fw={700} c="orange">
                    {order.grandTotal?.toLocaleString()} Tk
                  </Table.Td>
                  <Table.Td c="dimmed">
                    {dayjs(order.createdAt).format("MMM DD, YYYY HH:mm")}
                  </Table.Td>
                  <Table.Td>
                    <ActionIcon
                      size="lg"
                      variant="light"
                      color="orange"
                      radius="xl"
                      onClick={() => setViewOrder(order)}
                    >
                      <IconEye size={18} />
                    </ActionIcon>
                  </Table.Td>
                </Table.Tr>
              ))
            )}
          </Table.Tbody>
        </Table>
      </Paper>

      {/* Create Order Modal */}
      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        title={null}
        size="xl"
        centered
        radius="xl"
        overlayProps={{ blur: 10, backgroundOpacity: 0.7 }}
        scrollAreaComponent={ScrollArea.Autosize}
      >
        <Box p="lg">
          <Group mb="xl" align="center">
            <ThemeIcon
              size={60}
              radius="xl"
              variant="gradient"
              gradient={{ from: "orange", to: "red" }}
            >
              <IconPlus size={32} />
            </ThemeIcon>
            <Title order={3} fw={800}>
              Create New Order
            </Title>
          </Group>

          <Divider mb="xl" />

          {/* Customer Info */}
          <Stack gap="md" mb="xl">
            <Title order={4} fw={700}>
              Customer Information
            </Title>
            <Group grow>
              <TextInput
                label="Full Name"
                placeholder="John Doe"
                leftSection={<IconUser size={18} />}
                value={formData.customerName}
                onChange={(e) =>
                  setFormData({ ...formData, customerName: e.target.value })
                }
                required
                size="lg"
                radius="lg"
              />
              <TextInput
                label="Email Address"
                placeholder="john@example.com"
                leftSection={<IconMail size={18} />}
                value={formData.customerEmail}
                onChange={(e) =>
                  setFormData({ ...formData, customerEmail: e.target.value })
                }
                required
                size="lg"
                radius="lg"
              />
              <TextInput
                label="Phone Number"
                placeholder="+880 1XXX-XXXXXX"
                leftSection={<IconPhone size={18} />}
                value={formData.customerPhone}
                onChange={(e) =>
                  setFormData({ ...formData, customerPhone: e.target.value })
                }
                size="lg"
                radius="lg"
              />
            </Group>
          </Stack>

          <Divider
            label="Add Products to Order"
            labelPosition="center"
            my="xl"
          />

          <Group grow align="end" mb="lg">
            <Select
              label="Select Product"
              placeholder="Choose a product"
              data={productOptions}
              value={cartItem.productId}
              onChange={(val) => {
                const prod = products.find((p) => p.id === parseInt(val));
                setCartItem({
                  ...cartItem,
                  productId: val,
                  unitPrice: prod?.price || 0,
                });
              }}
              searchable
              size="lg"
              radius="lg"
            />
            <NumberInput
              label="Quantity"
              value={cartItem.quantity}
              onChange={(val) => setCartItem({ ...cartItem, quantity: val })}
              min={1}
              size="lg"
              radius="lg"
            />
            <Select
              label="Apply Promotion (Optional)"
              placeholder="No promotion"
              data={promotionOptions}
              value={cartItem.promotionId}
              onChange={(val) => setCartItem({ ...cartItem, promotionId: val })}
              clearable
              size="lg"
              radius="lg"
            />
            <Button
              onClick={handleAddToCart}
              size="lg"
              radius="lg"
              color="orange"
            >
              Add Item
            </Button>
          </Group>

          {/* Cart Items */}
          <Card withBorder shadow="sm" radius="lg" p="lg" mb="lg">
            <Text fw={700} size="lg" mb="md">
              Order Items ({formData.items.length})
            </Text>
            {formData.items.length === 0 ? (
              <Center h={120} c="dimmed">
                <Text>No items added yet</Text>
              </Center>
            ) : (
              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Product</Table.Th>
                    <Table.Th ta="center">Qty</Table.Th>
                    <Table.Th ta="right">Price</Table.Th>
                    <Table.Th>Promotion</Table.Th>
                    <Table.Th ta="right">Total</Table.Th>
                    <Table.Th></Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {formData.items.map((item, idx) => {
                    const prod = products.find((p) => p.id === item.productId);
                    const promo = promotions.find(
                      (p) => p.id === item.promotionId
                    );
                    return (
                      <Table.Tr key={idx}>
                        <Table.Td fw={600}>{prod?.name}</Table.Td>
                        <Table.Td ta="center">{item.quantity}</Table.Td>
                        <Table.Td ta="right">
                          {item.unitPrice.toLocaleString()} Tk
                        </Table.Td>
                        <Table.Td>
                          {promo ? (
                            <Badge
                              color="green"
                              variant="light"
                              leftSection={<IconTag size={12} />}
                            >
                              {promo.title}
                            </Badge>
                          ) : (
                            "—"
                          )}
                        </Table.Td>
                        <Table.Td ta="right" fw={700}>
                          {(item.unitPrice * item.quantity).toLocaleString()} Tk
                        </Table.Td>
                        <Table.Td>
                          <ActionIcon
                            color="red"
                            variant="subtle"
                            onClick={() => handleRemoveFromCart(idx)}
                          >
                            <IconTrash size={16} />
                          </ActionIcon>
                        </Table.Td>
                      </Table.Tr>
                    );
                  })}
                </Table.Tbody>
              </Table>
            )}
          </Card>

          {/* Summary */}
          <Card withBorder shadow="md" radius="lg" p="lg" bg="orange.0">
            <Group justify="space-between" mb="sm">
              <Text fw={600}>Subtotal</Text>
              <Text fw={700} size="xl">
                {calculateSubtotal().toLocaleString()} Tk
              </Text>
            </Group>
            <Group justify="space-between" mb="sm">
              <Text c="red" fw={600}>
                Total Discount (calculated on backend)
              </Text>
              <Text c="red" fw={700}>
                Auto-applied
              </Text>
            </Group>
            <Divider my="md" />
            <Group justify="space-between">
              <Text size="xl" fw={800}>
                Grand Total
              </Text>
              <Text size="xl" fw={900} c="orange">
                {calculateSubtotal().toLocaleString()} Tk
              </Text>
            </Group>
          </Card>

          <Group justify="flex-end" mt="xl" gap="md">
            <Button
              variant="subtle"
              size="lg"
              radius="xl"
              onClick={() => setOpened(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              size="lg"
              radius="xl"
              variant="gradient"
              gradient={{ from: "orange", to: "red" }}
              disabled={formData.items.length === 0}
            >
              Create Order
            </Button>
          </Group>
        </Box>
      </Modal>

      {/* View Order Modal */}
      <Modal
        opened={!!viewOrder}
        onClose={() => setViewOrder(null)}
        title={null}
        size="lg"
        centered
        radius="xl"
      >
        {viewOrder && (
          <Box p="lg">
            <Group mb="xl" align="center">
              <ThemeIcon size={60} radius="xl" color="orange" variant="light">
                <IconShoppingCart size={32} />
              </ThemeIcon>
              <div>
                <Title order={3}>Order #{viewOrder.id}</Title>
                <Text c="dimmed">
                  {dayjs(viewOrder.createdAt).format(
                    "MMMM DD, YYYY [at] HH:mm"
                  )}
                </Text>
              </div>
            </Group>

            <Card withBorder radius="lg" p="lg" mb="lg">
              <Title order={4} mb="md">
                Customer Details
              </Title>
              <Group>
                <Text>
                  <strong>Name:</strong> {viewOrder.customerName}
                </Text>
                <Text>
                  <strong>Email:</strong> {viewOrder.customerEmail}
                </Text>
                <Text>
                  <strong>Phone:</strong>{" "}
                  {viewOrder.customerPhone || "Not provided"}
                </Text>
              </Group>
            </Card>

            <Card withBorder radius="lg" p="lg" mb="lg">
              <Title order={4} mb="md">
                Order Items
              </Title>
              <Table>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Product</Table.Th>
                    <Table.Th ta="center">Qty</Table.Th>
                    <Table.Th ta="right">Price</Table.Th>
                    <Table.Th ta="right">Discount</Table.Th>
                    <Table.Th ta="right">Line Total</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {viewOrder.items.map((item, i) => (
                    <Table.Tr key={i}>
                      <Table.Td>
                        {item.product?.name || "Unknown Product"}
                      </Table.Td>
                      <Table.Td ta="center">{item.quantity}</Table.Td>
                      <Table.Td ta="right">
                        {item.unitPrice.toLocaleString()} Tk
                      </Table.Td>
                      <Table.Td ta="right" c="red">
                        -{item.discount || 0} Tk
                      </Table.Td>
                      <Table.Td ta="right" fw={600}>
                        {(
                          item.unitPrice * item.quantity -
                          (item.discount || 0)
                        ).toLocaleString()}{" "}
                        Tk
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Card>

            <Card withBorder radius="lg" p="lg" bg="orange.0">
              <Group justify="space-between">
                <Text fw={600}>Subtotal:</Text>
                <Text>{viewOrder.subtotal.toLocaleString()} Tk</Text>
              </Group>
              <Group justify="space-between">
                <Text c="red" fw={600}>
                  Total Discount:
                </Text>
                <Text c="red">
                  -{viewOrder.totalDiscount.toLocaleString()} Tk
                </Text>
              </Group>
              <Divider my="md" />
              <Group justify="space-between">
                <Text size="xl" fw={800}>
                  Grand Total:
                </Text>
                <Text size="xl" fw={900} c="orange">
                  {viewOrder.grandTotal.toLocaleString()} Tk
                </Text>
              </Group>
            </Card>
          </Box>
        )}
      </Modal>
    </Box>
  );
};

export default OrderList;
