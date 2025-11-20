import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Group,
  Text,
  ActionIcon,
  Modal,
  TextInput,
  Switch,
  Stack,
  Select,
  Badge,
  NumberInput,
  Paper,
  Title,
  Divider,
  Flex,
  rem,
  Box,
  Center,
  ThemeIcon,
} from "@mantine/core";
import { DatePickerInput } from "@mantine/dates";
import { notifications } from "@mantine/notifications";
import {
  IconEdit,
  IconTrash,
  IconPlus,
  IconCalendar,
  IconArrowRight,
  IconCalendarEvent,
  IconPercentage,
  IconCurrencyTaka,
  IconSettings,
} from "@tabler/icons-react";
import dayjs from "dayjs";
import { apiGet, apiPost, apiPut, apiDelete } from "../../utils/api";

const PromotionList = () => {
  const [promotions, setPromotions] = useState([]);
  const [opened, setOpened] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState(null);
  const [dateError, setDateError] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: null,
    endDate: null,
    type: "PERCENTAGE",
    percentage: 0,
    fixedAmount: 0,
    enabled: true,
  });

  useEffect(() => {
    fetchPromotions();
  }, []);

  const fetchPromotions = async () => {
    try {
      const response = await apiGet("/promotions/all");
      const data = await response.json();
      setPromotions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching promotions:", error);
      setPromotions([]);
    }
  };

  const handleSubmit = () => {
    if (!formData.startDate || !formData.endDate) {
      setDateError("Both dates are required");
      notifications.show({
        title: "Missing Dates",
        message: "Please select start and end dates",
        color: "red",
      });
      return;
    }
    if (formData.endDate < formData.startDate) {
      setDateError("End date must be after start date");
      notifications.show({
        title: "Invalid Range",
        message: "End date cannot be before start date",
        color: "red",
      });
      return;
    }
    setDateError("");
    editingPromotion ? handleUpdate() : handleCreate();
  };

  const handleCreate = async () => {
    try {
      await apiPost("/promotions", {
        ...formData,
        startDate: formData.startDate.toISOString(),
        endDate: formData.endDate.toISOString(),
      });
      notifications.show({
        title: "Success!",
        message: "Promotion created",
        color: "green",
      });
      fetchPromotions();
      closeModal();
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "Failed to create promotion",
        color: "red",
      });
    }
  };

  const handleUpdate = async () => {
    try {
      await apiPut(`/promotions/${editingPromotion.id}`, {
        title: formData.title,
        startDate: formData.startDate.toISOString(),
        endDate: formData.endDate.toISOString(),
      });
      notifications.show({
        title: "Updated!",
        message: "Promotion updated successfully",
        color: "teal",
      });
      fetchPromotions();
      closeModal();
    } catch (error) {
      notifications.show({
        title: "Error",
        message: "Failed to update",
        color: "red",
      });
    }
  };

  const closeModal = () => {
    setOpened(false);
    setEditingPromotion(null);
    setDateError("");
    setFormData({
      title: "",
      description: "",
      startDate: null,
      endDate: null,
      type: "PERCENTAGE",
      percentage: 0,
      fixedAmount: 0,
      enabled: true,
    });
  };

  const openEditModal = (promotion) => {
    setEditingPromotion(promotion);
    setFormData({
      title: promotion.title,
      description: promotion.description || "",
      startDate: new Date(promotion.startDate),
      endDate: new Date(promotion.endDate),
      type: promotion.type,
      percentage: promotion.percentage || 0,
      fixedAmount: promotion.fixedAmount || 0,
      enabled: promotion.enabled,
    });
    setOpened(true);
  };

  const handleToggleEnabled = async (id, current) => {
    try {
      await apiPut(`/promotions/${id}`, { enabled: !current });
      fetchPromotions();
    } catch (err) {
      notifications.show({
        title: "Error",
        message: "Failed to toggle status",
        color: "red",
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this promotion permanently?")) return;
    try {
      await apiDelete(`/promotions/${id}`);
      notifications.show({
        title: "Deleted",
        message: "Promotion removed",
        color: "orange",
      });
      fetchPromotions();
    } catch (err) {
      notifications.show({
        title: "Error",
        message: "Failed to delete",
        color: "red",
      });
    }
  };

  return (
    <>
      {/* Main Container */}
      <Box p={{ base: "md", sm: "xl" }} bg="gray.0" mih="100vh">
        <Paper radius="xl" shadow="lg" p={{ base: "lg", md: "xl" }} withBorder>
          <Flex justify="space-between" align="center" mb="xl">
            <Group>
              <ThemeIcon size={48} radius="xl" color="violet" variant="light">
                <IconCalendarEvent size={28} />
              </ThemeIcon>
              <div>
                <Title order={2} fw={800} c="dark">
                  Promotion Management
                </Title>
                <Text size="sm" c="dimmed">
                  Create and manage discount campaigns
                </Text>
              </div>
            </Group>
            <Button
              leftSection={<IconPlus size={20} />}
              onClick={() => setOpened(true)}
              size="md"
              radius="xl"
              variant="gradient"
              gradient={{ from: "violet", to: "indigo" }}
            >
              New Promotion
            </Button>
          </Flex>

          {/* Beautiful Table */}
          <Table
            verticalSpacing="lg"
            highlightOnHover
            withTableBorder
            withColumnBorders
            striped
            fontSize="md"
          >
            <Table.Thead>
              <Table.Tr bg="violet.1">
                <Table.Th>Title</Table.Th>
                <Table.Th>Description</Table.Th>
                <Table.Th ta="center">Promotion Period</Table.Th>
                <Table.Th>Type</Table.Th>
                <Table.Th>Discount</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {promotions.length === 0 ? (
                <Table.Tr>
                  <Table.Td colSpan={7}>
                    <Center py="xl" c="dimmed">
                      <Text size="lg">
                        No promotions yet. Create your first one!
                      </Text>
                    </Center>
                  </Table.Td>
                </Table.Tr>
              ) : (
                promotions.map((p) => (
                  <Table.Tr
                    key={p.id}
                    _hover={{ bg: "violet.0" }}
                    transition="background 0.2s"
                  >
                    <Table.Td fw={600} c="dark">
                      {p.title}
                    </Table.Td>
                    <Table.Td c="dimmed" fs="italic">
                      {p.description || "—"}
                    </Table.Td>

                    {/* Beautiful Date Range with Arrow */}
                    <Table.Td>
                      <Group justify="center" gap="xs" wrap="nowrap">
                        <Badge
                          variant="light"
                          color="blue"
                          size="lg"
                          radius="xl"
                        >
                          {dayjs(p.startDate).format("MMM DD")}
                        </Badge>
                        <IconArrowRight
                          size={20}
                          color="var(--mantine-color-violet-6)"
                        />
                        <Badge
                          variant="light"
                          color="teal"
                          size="lg"
                          radius="xl"
                        >
                          {dayjs(p.endDate).format("MMM DD, YYYY")}
                        </Badge>
                      </Group>
                    </Table.Td>

                    <Table.Td>
                      <Badge
                        leftSection={
                          p.type === "PERCENTAGE" ? (
                            <IconPercentage size={14} />
                          ) : p.type === "FIXED" ? (
                            <IconCurrencyTaka size={14} />
                          ) : (
                            <IconSettings size={14} />
                          )
                        }
                        color={
                          p.type === "PERCENTAGE"
                            ? "blue"
                            : p.type === "FIXED"
                            ? "grape"
                            : "pink"
                        }
                        variant="filled"
                        size="lg"
                      >
                        {p.type}
                      </Badge>
                    </Table.Td>

                    <Table.Td fw={700} c="violet">
                      {p.type === "PERCENTAGE" && `${p.percentage}% Off`}
                      {p.type === "FIXED" && `${p.fixedAmount} Tk Off`}
                      {p.type === "WEIGHTED" && "Weighted Rule"}
                    </Table.Td>

                    <Table.Td>
                      <Badge
                        color={p.enabled ? "green" : "red"}
                        variant={p.enabled ? "filled" : "outline"}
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
          overlayProps={{ backgroundOpacity: 0.7, blur: 10 }}
          transitionProps={{ transition: "fade", duration: 300 }}
        >
          <Box p="md">
            <Group mb="xl">
              <ThemeIcon
                size={50}
                radius="xl"
                color="violet"
                variant="gradient"
                gradient={{ from: "violet", to: "indigo" }}
              >
                {editingPromotion ? (
                  <IconEdit size={28} />
                ) : (
                  <IconPlus size={28} />
                )}
              </ThemeIcon>
              <div>
                <Title order={3} fw={800}>
                  {editingPromotion ? "Edit Promotion" : "Create New Promotion"}
                </Title>
                <Text c="dimmed">Fill in the details below</Text>
              </div>
            </Group>

            <Divider mb="xl" />

            <Stack gap="lg">
              <TextInput
                label="Promotion Title"
                placeholder="Black Friday Mega Sale 2025"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
                size="lg"
                radius="lg"
              />

              {!editingPromotion && (
                <TextInput
                  label="Description (Optional)"
                  placeholder="Up to 70% off on selected items..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  size="md"
                  radius="lg"
                />
              )}

              {/* Stunning Date Range */}
              <div>
                <Text size="sm" fw={600} mb="md" c="dark">
                  Promotion Period
                </Text>
                <Group grow>
                  <DatePickerInput
                    leftSection={<IconCalendar size={20} />}
                    label="Start Date"
                    placeholder="When does it start?"
                    value={formData.startDate}
                    onChange={(val) => {
                      setFormData({ ...formData, startDate: val });
                      setDateError("");
                    }}
                    minDate={new Date()}
                    required
                    size="lg"
                    radius="lg"
                    clearable
                  />
                  <DatePickerInput
                    leftSection={<IconCalendar size={20} />}
                    label="End Date"
                    placeholder="When does it end?"
                    value={formData.endDate}
                    onChange={(val) => {
                      setFormData({ ...formData, endDate: val });
                      setDateError("");
                    }}
                    minDate={formData.startDate || new Date()}
                    required
                    size="lg"
                    radius="lg"
                    clearable
                    error={!!dateError}
                  />
                </Group>
                {dateError && (
                  <Text c="red" size="sm" mt="xs" ta="center" fw={500}>
                    {dateError}
                  </Text>
                )}
              </div>

              {!editingPromotion && (
                <>
                  <Select
                    label="Discount Type"
                    data={[
                      { value: "PERCENTAGE", label: "Percentage Discount (%)" },
                      { value: "FIXED", label: "Fixed Amount (Tk)" },
                      { value: "WEIGHTED", label: "Weighted / Tiered" },
                    ]}
                    value={formData.type}
                    onChange={(val) => setFormData({ ...formData, type: val })}
                    size="lg"
                    radius="lg"
                  />

                  {formData.type === "PERCENTAGE" && (
                    <NumberInput
                      label="Percentage Off"
                      placeholder="30"
                      value={formData.percentage}
                      onChange={(val) =>
                        setFormData({ ...formData, percentage: val })
                      }
                      min={1}
                      max={99}
                      suffix="%"
                      size="lg"
                      radius="lg"
                    />
                  )}

                  {formData.type === "FIXED" && (
                    <NumberInput
                      label="Fixed Discount Amount"
                      placeholder="500"
                      value={formData.fixedAmount}
                      onChange={(val) =>
                        setFormData({ ...formData, fixedAmount: val })
                      }
                      min={1}
                      suffix=" Tk"
                      size="lg"
                      radius="lg"
                    />
                  )}

                  <Switch
                    label="Enable immediately after creation"
                    checked={formData.enabled}
                    onChange={(e) =>
                      setFormData({ ...formData, enabled: e.target.checked })
                    }
                    size="lg"
                    color="green"
                  />
                </>
              )}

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
                  gradient={{ from: "violet", to: "indigo" }}
                >
                  {editingPromotion ? "Update Promotion" : "Create Promotion"}
                </Button>
              </Group>
            </Stack>
          </Box>
        </Modal>
      </Box>
    </>
  );
};

export default PromotionList;
