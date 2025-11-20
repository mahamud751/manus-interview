import {
  Box,
  Button,
  Card,
  Center,
  Container,
  Divider,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  ThemeIcon,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import { IconLock, IconLogin, IconMail } from "@tabler/icons-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { authActions } from "../../store/reducers/authReducer";

const SignIn = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const form = useForm({
    initialValues: {
      identifier: "",
      password: "",
    },
    validate: {
      identifier: (value) =>
        /^\S+@\S+$/.test(value) ? null : "Please enter a valid email",
      password: (value) =>
        value.length >= 6 ? null : "Password must be at least 6 characters",
    },
  });

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:4000/api/v1/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (response.ok) {
        dispatch(authActions.login(data.data.user));
        showNotification({
          title: "Welcome back! 👋",
          message: "Login successful",
          color: "green",
        });
        navigate("/dashboard");
      } else {
        showNotification({
          title: "Login Failed",
          message: data.message || "Invalid credentials",
          color: "red",
        });
      }
    } catch (error) {
      showNotification({
        title: "Network Error",
        message: "Unable to connect. Please try again.",
        color: "red",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      mih="100vh"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Container size={420}>
        <Card
          shadow="xl"
          padding="xl"
          radius="lg"
          withBorder
          style={{
            backdropFilter: "blur(10px)",
            background: "rgba(255, 255, 255, 0.95)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
          }}
        >
          <Center mb="lg">
            <ThemeIcon size={60} radius="xl" color="violet">
              <IconLogin size={32} stroke={1.8} />
            </ThemeIcon>
          </Center>

          <Title order={2} ta="center" fw={800} c="dark">
            Order Management System
          </Title>

          <Text size="lg" c="dimmed" ta="center" mt={5} fw={500}>
            Sign in to your account
          </Text>

          <Divider my="xl" />

          <form onSubmit={form.onSubmit(handleSubmit)}>
            <Stack gap="md">
              <TextInput
                leftSection={<IconMail size={18} />}
                label="Email Address"
                placeholder="abir@manush.tech"
                size="md"
                radius="md"
                {...form.getInputProps("identifier")}
              />

              <PasswordInput
                leftSection={<IconLock size={18} />}
                label="Password"
                placeholder="••••••••"
                size="md"
                radius="md"
                {...form.getInputProps("password")}
              />

              <Button
                type="submit"
                fullWidth
                size="lg"
                radius="md"
                loading={loading}
                loaderProps={{ type: "dots" }}
                style={{
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  marginTop: 20,
                }}
              >
                Sign In
              </Button>
            </Stack>
          </form>

          <Paper bg="gray.0" p="sm" mt="xl" radius="md">
            <Text size="sm" ta="center" c="dimmed" fw={500}>
              <strong>Demo Credentials:</strong>
              <br />
              Email:{" "}
              <Text span fw={700} c="dark">
                abir@manush.tech
              </Text>{" "}
              | Password:{" "}
              <Text span fw={700} c="dark">
                123456
              </Text>
            </Text>
          </Paper>

          <Text size="xs" c="dimmed" ta="center" mt="md">
            © 2025 Order Management System. All rights reserved.
          </Text>
        </Card>
      </Container>
    </Box>
  );
};

export default SignIn;
