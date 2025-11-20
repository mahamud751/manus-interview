import { SIGNIN } from "../../constants/AppUrls";
import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import { Box, Text, Group } from "@mantine/core";

const ProtectedPage = ({ children }) => {
  const location = useLocation();

  const isAuth = useSelector((state) => state.auth.isAuth);

  if (!isAuth) {
    return <Navigate to={SIGNIN} state={{ from: location.pathname }} />;
  } else {
    return (
      <Box style={{ display: "flex" }}>
        <Box style={{ flexShrink: 0 }}>
          <Sidebar />
        </Box>
        <Box style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <Box
            style={{
              height: 60,
              padding: "0 16px",
              display: "flex",
              alignItems: "center",
              borderBottom: "1px solid #eee",
            }}
          >
            <Group justify="space-between" style={{ width: "100%" }}>
              <Text fw={700}>Order Management System</Text>
            </Group>
          </Box>
          <Box style={{ flex: 1, padding: 16, overflow: "auto" }}>
            {children}
          </Box>
        </Box>
      </Box>
    );
  }
};

export default ProtectedPage;
