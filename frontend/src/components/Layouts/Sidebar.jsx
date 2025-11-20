import {
  ActionIcon,
  Avatar,
  Box,
  Divider,
  Group,
  Indicator,
  Paper,
  ScrollArea,
  Text,
  ThemeIcon,
  UnstyledButton,
  Tooltip,
} from "@mantine/core";
import {
  IconLayoutDashboard,
  IconLogout,
  IconPackage,
  IconReceipt,
  IconShoppingBag,
  IconTag,
} from "@tabler/icons-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import * as urls from "../../constants/AppUrls";
import { authActions } from "../../store/reducers/authReducer";
import { apiLogout } from "../../utils/api";
import { notifications } from "@mantine/notifications";

const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const menuItems = [
    {
      icon: IconLayoutDashboard,
      label: "Dashboard",
      href: urls.DASHBOARD,
      color: "violet",
    },
    {
      icon: IconPackage,
      label: "Products",
      href: urls.PRODUCTS,
      color: "blue",
    },
    {
      icon: IconTag,
      label: "Promotions",
      href: urls.PROMOTIONS,
      color: "green",
    },
    { icon: IconReceipt, label: "Orders", href: urls.ORDERS, color: "orange" },
  ];

  const handleLogout = async () => {
    try {
      const response = await apiLogout();
      if (response.ok) {
        dispatch(authActions.signout());
        navigate(urls.SIGNIN);
        notifications.show({
          title: "Success",
          message: "You have been logged out successfully",
          color: "green",
        });
      } else {
        const data = await response.json();
        notifications.show({
          title: "Error",
          message: data.message || "Failed to logout",
          color: "red",
        });
      }
    } catch (error) {
      console.error("Logout error:", error);
      notifications.show({
        title: "Error",
        message: "An error occurred during logout",
        color: "red",
      });
    }
  };

  const menuLinks = menuItems.map((item) => (
    <UnstyledButton
      key={item.label}
      component={NavLink}
      to={item.href}
      end
      sx={(theme) => ({
        display: "block",
        width: "100%",
        padding: theme.spacing.lg,
        borderRadius: theme.radius.lg,
        margin: "4px 12px",
        position: "relative",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        overflow: "hidden",

        "&:hover": {
          transform: "translateY(-4px) scale(1.02)",
          boxShadow: theme.shadows.xl,
          backgroundColor: `${theme.colors[item.color][0]}33`,
          borderLeft: `4px solid ${theme.colors[item.color][6]}`,
        },

        "&[data-active]": {
          background: `linear-gradient(90deg, ${
            theme.colors[item.color][1]
          } 0%, ${theme.colors[item.color][0]} 100%)`,
          color: theme.colors[item.color][8],
          fontWeight: 700,
          boxShadow: `0 8px 25px -8px ${theme.colors[item.color][5]}88`,
          transform: "translateY(-2px)",
          borderLeft: `5px solid ${theme.colors[item.color][6]}`,

          "& .menu-icon": {
            backgroundColor: theme.colors[item.color][6],
            color: "white",
            transform: "rotate(8deg) scale(1.15)",
            boxShadow: `0 0 20px ${theme.colors[item.color][4]}`,
          },

          "& .indicator": {
            opacity: 1,
            transform: "scale(1)",
          },
        },
      })}
    >
      {({ isActive }) => (
        <>
          {/* Glowing Left Indicator */}
          <Indicator
            inline
            color={item.color}
            size={12}
            offset={-36}
            position="middle-start"
            withBorder
            className="indicator"
            sx={{
              opacity: isActive ? 1 : 0,
              transform: isActive ? "scale(1.4)" : "scale(0)",
              transition: "all 0.3s",
            }}
          />

          <Group>
            <ThemeIcon
              size={44}
              radius="xl"
              variant="light"
              color={isActive ? item.color : "gray"}
              className="menu-icon"
              sx={(theme) => ({
                transition: "all 0.3s ease",
                backgroundColor: isActive
                  ? theme.colors[item.color][6]
                  : undefined,
                color: isActive ? "white" : undefined,
              })}
            >
              <item.icon size={24} stroke={2} />
            </ThemeIcon>

            <Text size="md" fw={600}>
              {item.label}
            </Text>
          </Group>
        </>
      )}
    </UnstyledButton>
  ));

  return (
    <Paper
      w={300}
      h="100vh"
      p={0}
      radius={0}
      shadow="xl"
      sx={{
        position: "fixed",
        left: 0,
        top: 0,
        bottom: 0,
        zIndex: 100,
        background: "linear-gradient(to bottom, #fafafa 0%, #f5f5f5 100%)",
        borderRight: "1px solid #e0e0e0",
      }}
    >
      {/* Gradient Header */}
      <Box
        p="xl"
        sx={(theme) => ({
          background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
          color: "white",
          textAlign: "center",
        })}
      >
        <ThemeIcon size={70} radius="xl" variant="light" color="white" mb="md">
          <IconShoppingBag size={40} stroke={1.8} />
        </ThemeIcon>
        <Text size="xl" fw={900}>
          Admin Panel
        </Text>
        <Text size="sm" opacity={0.9}>
          Order Management System
        </Text>
      </Box>

      <Divider />

      {/* Scrollable Menu */}
      <ScrollArea h="calc(100vh - 440px)" offsetScrollbars>
        <Box py="md">{menuLinks}</Box>
      </ScrollArea>

      <Divider />

      {/* User Footer */}
      <Box p="md">
        <Group>
          <Avatar
            radius="xl"
            size="lg"
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"
            color="violet"
          />
          <Box flex={1}>
            <Text size="sm" fw={700}>
              {user?.name || "Admin User"}
            </Text>
            <Text size="xs" c="dimmed">
              {user?.email || "admin@store.com"}
            </Text>
          </Box>
          <Tooltip label="Logout" position="left">
            <ActionIcon
              size="lg"
              variant="subtle"
              color="gray"
              onClick={handleLogout}
              style={{ cursor: "pointer" }}
            >
              <IconLogout size={22} />
            </ActionIcon>
          </Tooltip>
        </Group>
      </Box>
    </Paper>
  );
};

export default Sidebar;
