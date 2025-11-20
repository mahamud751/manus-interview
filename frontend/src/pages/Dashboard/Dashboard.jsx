import {
  ActionIcon,
  BackgroundImage,
  Badge,
  Box,
  Button,
  Card,
  Center,
  Divider,
  Group,
  Loader,
  Overlay,
  RingProgress,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
  Table,
  Paper,
  Avatar,
  HoverCard,
  Progress,
  Indicator,
} from "@mantine/core";
import {
  IconLayoutDashboard,
  IconPackage,
  IconTag,
  IconReceipt2,
  IconRefresh,
  IconShoppingCart,
  IconTrendingUp,
  IconUser,
  IconArrowUpRight,
  IconClock,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { apiGet } from "../../utils/api";
import { useNavigate } from "react-router-dom";
import * as urls from "../../constants/AppUrls";

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProducts: 0,
    activePromotions: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [prodRes, promoRes, orderRes] = await Promise.all([
        apiGet("/products/all"),
        apiGet("/promotions"),
        apiGet("/orders"),
      ]);

      const products = await prodRes.json();
      const promotions = await promoRes.json();
      const orders = await orderRes.json();

      const totalProducts = Array.isArray(products) ? products.length : 0;
      const activePromotions = Array.isArray(promotions)
        ? promotions.filter((p) => p.enabled).length
        : 0;
      const totalOrders = Array.isArray(orders) ? orders.length : 0;
      const totalRevenue = orders.reduce(
        (sum, o) => sum + (o.grandTotal || 0),
        0
      );

      setStats({ totalProducts, activePromotions, totalOrders, totalRevenue });

      // Recent Orders
      const sorted = [...orders]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 6);
      setRecentOrders(sorted);

      // Top Products
      const sales = {};
      orders.forEach((order) => {
        order.items.forEach((item) => {
          const name = item.product?.name || "Unknown";
          sales[name] = (sales[name] || 0) + item.quantity;
        });
      });

      setTopProducts(
        Object.entries(sales)
          .map(([name, qty]) => ({ name, quantity: qty }))
          .sort((a, b) => b.quantity - a.quantity)
          .slice(0, 6)
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const quickLinks = [
    {
      title: "Dashboard",
      icon: IconLayoutDashboard,
      color: "violet",
      gradient: { from: "violet", to: "purple" },
      href: urls.DASHBOARD,
      stat: "Home",
    },
    {
      title: "Products",
      icon: IconPackage,
      color: "blue",
      gradient: { from: "blue", to: "cyan" },
      href: urls.PRODUCTS,
      stat: `${stats.totalProducts} items`,
    },
    {
      title: "Promotions",
      icon: IconTag,
      color: "green",
      gradient: { from: "green", to: "lime" },
      href: urls.PROMOTIONS,
      stat: `${stats.activePromotions} active`,
    },
    {
      title: "Orders",
      icon: IconReceipt2,
      color: "orange",
      gradient: { from: "orange", to: "red" },
      href: urls.ORDERS,
      stat: `${stats.totalOrders} total`,
    },
  ];

  const QuickCard = ({ title, icon: Icon, color, gradient, href, stat }) => (
    <Card
      component="a"
      href={href}
      onClick={(e) => {
        e.preventDefault();
        navigate(href);
      }}
      shadow="xl"
      radius="xl"
      p="lg"
      withBorder
      style={{
        cursor: "pointer",
        background: `linear-gradient(135deg, var(--mantine-color-${color}-0) 0%, var(--mantine-color-${color}-1) 100%)`,
        border: `1px solid var(--mantine-color-${color}-3)`,
        transition: "all 0.4s ease",
        position: "relative",
        overflow: "hidden",
      }}
      className="quick-card"
      sx={{
        "&:hover": {
          transform: "translateY(-12px) scale(1.03)",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        },
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: `linear-gradient(90deg, var(--mantine-color-${color}-6), var(--mantine-color-${color}-4))`,
        },
      }}
    >
      <Group justify="space-between" align="center">
        <Stack gap={4}>
          <Text size="sm" c="dimmed" fw={600} tt="uppercase">
            {title}
          </Text>
          <Text size="lg" fw={800} c={color}>
            {stat}
          </Text>
        </Stack>
        <ThemeIcon
          size={68}
          radius="xl"
          variant="gradient"
          gradient={gradient}
          style={{ boxShadow: "0 10px 30px rgba(0,0,0,0.15)" }}
        >
          <Icon size={36} stroke={1.8} />
        </ThemeIcon>
      </Group>
      <Indicator
        inline
        color={color}
        size={16}
        position="bottom-end"
        offset={10}
        label={<IconArrowUpRight size={14} />}
        withBorder
      />
    </Card>
  );

  return (
    <Box p={{ base: "md", lg: "xl" }} bg="gray.0" mih="100vh">
      {/* Header */}
      <Group justify="space-between" align="center" mb="xl">
        <Stack gap={0}>
          <Title order={1} fw={900} c="dark">
            Welcome Back, Admin!
          </Title>
          <Text size="xl" c="dimmed">
            Here's your store overview •{" "}
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </Text>
        </Stack>
        <ActionIcon
          size={56}
          radius="xl"
          variant="gradient"
          gradient={{ from: "violet", to: "blue" }}
          onClick={fetchDashboardData}
          loading={loading}
        >
          <IconRefresh size={28} />
        </ActionIcon>
      </Group>

      {/* 4 Colorful Quick Access Cards */}
      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="lg" mb="xl">
        {quickLinks.map((link) => (
          <QuickCard key={link.title} {...link} />
        ))}
      </SimpleGrid>

      {/* Main Stats + Recent Orders */}
      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="xl" mb="xl">
        {/* Revenue Card */}
        <Card
          shadow="xl"
          radius="xl"
          p="xl"
          withBorder
          bg="violet.9"
          style={{ color: "white", position: "relative", overflow: "hidden" }}
        >
          <BackgroundImage
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200"
            opacity={0.15}
          />
          <Overlay color="#000" opacity={0.4} />
          <Stack pos="relative" h="100%">
            <Group>
              <ThemeIcon size={60} radius="xl" color="white" variant="outline">
                <IconTrendingUp size={32} />
              </ThemeIcon>
              <div>
                <Text size="sm" opacity={0.9}>
                  Total Revenue
                </Text>
                <Title order={2}>
                  {loading ? (
                    <Loader color="white" />
                  ) : (
                    `Tk ${stats.totalRevenue.toLocaleString()}`
                  )}
                </Title>
              </div>
            </Group>
            <Progress
              value={85}
              size="xl"
              radius="xl"
              color="green"
              striped
              animated
              mt="xl"
            />
            <Text size="sm" mt="xs" opacity={0.8}>
              +23% from last month
            </Text>
          </Stack>
        </Card>

        {/* Recent Orders */}
        <Card shadow="xl" radius="xl" p="xl" withBorder>
          <Group justify="space-between" mb="md">
            <Title order={3} fw={800}>
              Recent Orders
            </Title>
            <Badge color="blue" size="lg" variant="filled">
              <IconClock size={16} /> Latest
            </Badge>
          </Group>
          <Divider mb="md" />

          {loading ? (
            <Center h={300}>
              <Loader size={48} />
            </Center>
          ) : recentOrders.length === 0 ? (
            <Center h={300} c="dimmed">
              <Stack align="center">
                <IconShoppingCart size={64} opacity={0.3} />
                <Text size="xl">No orders yet</Text>
              </Stack>
            </Center>
          ) : (
            <Table verticalSpacing="md" highlightOnHover>
              <Table.Tbody>
                {recentOrders.map((order) => (
                  <Table.Tr key={order.id}>
                    <Table.Td>
                      <Group>
                        <Avatar color="violet" radius="xl">
                          #{order.id.toString().slice(-3)}
                        </Avatar>
                        <Stack gap={0}>
                          <Text fw={600}>{order.customerName}</Text>
                          <Text size="xs" c="dimmed">
                            {order.customerEmail}
                          </Text>
                        </Stack>
                      </Group>
                    </Table.Td>
                    <Table.Td ta="center">
                      <Badge color="orange" variant="light">
                        {order.items.length} items
                      </Badge>
                    </Table.Td>
                    <Table.Td ta="right" fw={700} c="violet">
                      Tk {order.grandTotal.toLocaleString()}
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          )}
        </Card>
      </SimpleGrid>

      {/* Top Products */}
      <Card shadow="xl" radius="xl" p="xl" withBorder>
        <Group justify="space-between" mb="lg">
          <Title order={3} fw={800}>
            Top Selling Products
          </Title>
          <Button
            variant="light"
            color="violet"
            radius="xl"
            onClick={() => navigate(urls.PRODUCTS)}
          >
            View All Products
          </Button>
        </Group>

        {loading ? (
          <Center h={250}>
            <Loader />
          </Center>
        ) : topProducts.length === 0 ? (
          <Center h={250} c="dimmed">
            <Stack align="center">
              <IconPackage size={64} opacity={0.3} />
              <Text size="xl">No sales yet</Text>
            </Stack>
          </Center>
        ) : (
          <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
            {topProducts.map((p, i) => (
              <HoverCard key={i} width={280} shadow="md">
                <HoverCard.Target>
                  <Paper
                    p="md"
                    radius="lg"
                    withBorder
                    style={{ cursor: "pointer" }}
                  >
                    <Group>
                      <RingProgress
                        size={80}
                        thickness={8}
                        sections={[
                          {
                            value: (p.quantity / topProducts[0].quantity) * 100,
                            color: "violet",
                          },
                        ]}
                        label={
                          <Text size="xs" ta="center" fw={700}>
                            #{i + 1}
                          </Text>
                        }
                      />
                      <Stack gap={4} style={{ flex: 1 }}>
                        <Text fw={700} size="lg">
                          {p.name}
                        </Text>
                        <Text size="sm" c="dimmed">
                          {p.quantity} units sold
                        </Text>
                      </Stack>
                      <ThemeIcon
                        color="violet"
                        variant="light"
                        radius="xl"
                        size="lg"
                      >
                        <IconTrendingUp size={20} />
                      </ThemeIcon>
                    </Group>
                  </Paper>
                </HoverCard.Target>
                <HoverCard.Dropdown>
                  <Text size="sm">Best seller #{i + 1} this month</Text>
                </HoverCard.Dropdown>
              </HoverCard>
            ))}
          </SimpleGrid>
        )}
      </Card>

      {/* Floating Animation */}
      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }
        .quick-card:hover {
          animation: float 5s ease-in-out infinite;
        }
      `}</style>
    </Box>
  );
};

export default Dashboard;
