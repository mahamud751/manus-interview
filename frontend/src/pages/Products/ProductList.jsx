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
  Switch,
  Stack,
  Badge,
  Paper,
  Title,
  Divider,
  ThemeIcon,
  Box,
  Center,
  Avatar,
  HoverCard,
  rem,
} from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  IconEdit,
  IconTrash,
  IconPlus,
  IconPackage,
  IconCurrencyTaka,
  IconWeight,
  IconCheck,
  IconX,
  IconInfoCircle,
} from "@tabler/icons-react";
import { apiGet, apiPost, apiPut, apiDelete } from "../../utils/api";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [opened, setOpened] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    weight: 0,
    enabled: true,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await apiGet("/products/all");
      const data = await response.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching products:", error);
      notifications.show({
        title: "Error",
        message: "Failed to load products",
        color: "red",
      });
    }
  };

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      notifications.show({
        title: "Required",
        message: "Product name is required",
        color: "red",
      });
      return;
    }
    if (formData.price < 0 || formData.weight < 0) {
      notifications.show({
        title: "Invalid",
        message: "Price and weight must be positive",
        color: "red",
      });
      return;
    }

    try {
      if (editingProduct) {
        await apiPut(`/products/${editingProduct.id}`, formData);
        notifications.show({
          title: "Updated",
          message: "Product updated!",
          color: "teal",
        });
      } else {
        await apiPost("/products", formData);
        notifications.show({
          title: "Success",
          message: "Product created!",
          color: "green",
        });
      }
      fetchProducts();
      closeModal();
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "Operation failed",
        color: "red",
      });
    }
  };

  const closeModal = () => {
    setOpened(false);
    setEditingProduct(null);
    setFormData({
      name: "",
      description: "",
      price: 0,
      weight: 0,
      enabled: true,
    });
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description || "",
      price: product.price,
      weight: product.weight,
      enabled: product.enabled,
    });
    setOpened(true);
  };

  const handleToggleEnabled = async (id, current) => {
    try {
      await apiPut(`/products/${id}`, { enabled: !current });
      fetchProducts();
    } catch {
      notifications.show({
        title: "Error",
        message: "Failed to update status",
        color: "red",
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product permanently?")) return;
    try {
      await apiDelete(`/products/${id}`);
      notifications.show({
        title: "Deleted",
        message: "Product removed",
        color: "orange",
      });
      fetchProducts();
    } catch {
      notifications.show({
        title: "Error",
        message: "Failed to delete",
        color: "red",
      });
    }
  };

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
              gradient={{ from: "blue", to: "cyan" }}
            >
              <IconPackage size={32} />
            </ThemeIcon>
            <div>
              <Title order={2} fw={800} c="dark">
                Product Management
              </Title>
              <Text c="dimmed">Manage your inventory and offerings</Text>
            </div>
          </Group>
          <Button
            leftSection={<IconPlus size={20} />}
            onClick={() => setOpened(true)}
            size="lg"
            radius="xl"
            variant="gradient"
            gradient={{ from: "blue", to: "cyan" }}
          >
            Add New Product
          </Button>
        </Group>

        {/* Table */}
        <Table
          verticalSpacing="md"
          highlightOnHover
          withTableBorder
          withColumnBorders
          striped
        >
          <Table.Thead>
            <Table.Tr bg="blue.1">
              <Table.Th>Product</Table.Th>
              <Table.Th>Description</Table.Th>
              <Table.Th ta="center">Price</Table.Th>
              <Table.Th ta="center">Weight</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {products.length === 0 ? (
              <Table.Tr>
                <Table.Td colSpan={6}>
                  <Center py="xl" c="dimmed">
                    <Stack align="center" gap="xs">
                      <IconPackage size={48} stroke={1} opacity={0.3} />
                      <Text size="lg">No products yet</Text>
                      <Text size="sm">
                        Click "Add New Product" to get started
                      </Text>
                    </Stack>
                  </Center>
                </Table.Td>
              </Table.Tr>
            ) : (
              products.map((p) => (
                <Table.Tr
                  key={p.id}
                  transition="0.2s"
                  _hover={{ bg: "blue.0" }}
                >
                  <Table.Td fw={600}>{p.name}</Table.Td>
                  <Table.Td c="dimmed" fs="italic">
                    {p.description || "—"}
                  </Table.Td>
                  <Table.Td ta="center" fw={700} c="blue">
                    <Group gap={4} justify="center">
                      <IconCurrencyTaka size={18} />
                      {p.price.toLocaleString()}
                    </Group>
                  </Table.Td>
                  <Table.Td ta="center" c="dimmed">
                    <Group gap={4} justify="center">
                      <IconWeight size={18} />
                      {p.weight} g
                    </Group>
                  </Table.Td>
                  <Table.Td>
                    <Badge
                      color={p.enabled ? "green" : "red"}
                      variant={p.enabled ? "filled" : "outline"}
                      leftSection={
                        p.enabled ? (
                          <IconCheck size={14} />
                        ) : (
                          <IconX size={14} />
                        )
                      }
                      size="lg"
                    >
                      {p.enabled ? "Active" : "Inactive"}
                    </Badge>
                  </Table.Td>
                  <Table.Td>
                    <Group gap="xs">
                      <Switch
                        checked={p.enabled}
                        onChange={() => handleToggleEnabled(p.id, p.enabled)}
                        color="green"
                      />
                      <ActionIcon
                        size="lg"
                        variant="light"
                        color="blue"
                        radius="xl"
                        onClick={() => openEditModal(p)}
                      >
                        <IconEdit size={18} />
                      </ActionIcon>
                      <ActionIcon
                        size="lg"
                        variant="light"
                        color="red"
                        radius="xl"
                        onClick={() => handleDelete(p.id)}
                      >
                        <IconTrash size={18} />
                      </ActionIcon>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))
            )}
          </Table.Tbody>
        </Table>
      </Paper>

      {/* Gorgeous Modal */}
      <Modal
        opened={opened}
        onClose={closeModal}
        title={null}
        size="lg"
        centered
        radius="xl"
        overlayProps={{ blur: 10, backgroundOpacity: 0.7 }}
        transitionProps={{ transition: "pop", duration: 300 }}
      >
        <Box p="md">
          <Group mb="xl" align="center">
            <ThemeIcon
              size={60}
              radius="xl"
              variant="gradient"
              gradient={{ from: "blue", to: "cyan" }}
            >
              {editingProduct ? <IconEdit size={32} /> : <IconPlus size={32} />}
            </ThemeIcon>
            <Title order={3} fw={800}>
              {editingProduct ? "Edit Product" : "Add New Product"}
            </Title>
          </Group>

          <Divider mb="xl" />

          <Stack gap="lg">
            <TextInput
              label="Product Name"
              placeholder="e.g. Premium Organic Rice"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
              size="lg"
              radius="lg"
            />

            <TextInput
              label="Description (Optional)"
              placeholder="Brief description for customers..."
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              size="md"
              radius="lg"
            />

            <Group grow>
              <NumberInput
                label="Price (Tk)"
                placeholder="499"
                value={formData.price}
                onChange={(val) => setFormData({ ...formData, price: val })}
                min={0}
                leftSection={<IconCurrencyTaka size={20} />}
                thousandSeparator
                size="lg"
                radius="lg"
              />

              <NumberInput
                label="Weight (grams)"
                placeholder="1000"
                value={formData.weight}
                onChange={(val) => setFormData({ ...formData, weight: val })}
                min={0}
                rightSection={
                  <Text c="dimmed" fw={500}>
                    g
                  </Text>
                }
                rightSectionWidth={50}
                size="lg"
                radius="lg"
              />
            </Group>

            <Switch
              label="Enable product (visible to customers)"
              checked={formData.enabled}
              onChange={(e) =>
                setFormData({ ...formData, enabled: e.target.checked })
              }
              size="lg"
              color="green"
            />

            <Group justify="flex-end" mt="xl" gap="md">
              <Button
                variant="subtle"
                size="lg"
                radius="xl"
                onClick={closeModal}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmit}
                size="lg"
                radius="xl"
                variant="gradient"
                gradient={{ from: "blue", to: "cyan" }}
              >
                {editingProduct ? "Update Product" : "Create Product"}
              </Button>
            </Group>
          </Stack>
        </Box>
      </Modal>
    </Box>
  );
};

export default ProductList;
