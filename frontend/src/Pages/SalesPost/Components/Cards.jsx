import { Box, Typography, Tooltip } from "@mui/material";
import { useEffect, useState } from "react";
import ApartmentIcon from "@mui/icons-material/Apartment";
import PaidIcon from "@mui/icons-material/Paid";
import TokenIcon from "@mui/icons-material/Token";
import PendingIcon from "@mui/icons-material/Pending";
import PeopleIcon from "@mui/icons-material/People";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import { useCardTextContext } from "../context/CardTextContext";
import { useSelectContext } from "../context/SelectedContext";

// Icon mapping for different card types
const iconMapping = {
  TotalBookedFlats: ApartmentIcon,
  TotalPaidAmount: PaidIcon,
  TotalTokenAmount: TokenIcon,
  TotalPendingAmount: PendingIcon,
  TotalCustomers: PeopleIcon,
};

// Color mapping for each card type
const cardColorMapping = {
  TotalBookedFlats: {
    icon: "#5856D6",
    background: "rgba(88, 86, 214, 0.1)",
  },
  TotalPaidAmount: {
    icon: "#34C759",
    background: "rgba(52, 199, 89, 0.1)",
  },
  TotalTokenAmount: {
    icon: "#007AFF",
    background: "rgba(0, 122, 255, 0.1)",
  },
  TotalPendingAmount: {
    icon: "#FF9500",
    background: "rgba(255, 149, 0, 0.1)",
  },
  TotalCustomers: {
    icon: "#FF2D55",
    background: "rgba(255, 45, 85, 0.1)",
  },
};

// Display labels for each card
const labelMapping = {
  TotalBookedFlats: "Total Booked Flats",
  TotalPaidAmount: "Total Paid Amount",
  TotalTokenAmount: "Total Token Amount",
  TotalPendingAmount: "Total Pending Amount",
  TotalCustomers: "Total Customers",
};

const SalesCard = ({ item, onClick, index, activeIndex }) => {
  const CardIcon = item.icon;
  const cardColor = cardColorMapping[item.key] || {
    icon: "#6E76E5",
    background: "rgba(110, 118, 229, 0.1)",
  };

  const isAmountCard = item.key.includes("Amount");
  const formattedValue = isAmountCard
    ? Number(item.value).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
        minimumFractionDigits: 0,
      })
    : item.value;

  return (
    <Tooltip
      title={`${item.label} - Click to view details`}
      arrow
      placement="top"
    >
      <Box
        margin={1}
        display="flex"
        flexDirection="column"
        justifyContent="space-between"
        width="24%"
        height="156px"
        minWidth="200px"
        padding={2}
        overflow="auto"
        borderRadius="15px"
        position="relative"
        bgcolor="white"
        onClick={onClick}
        mb="0.5rem"
        boxShadow={
          activeIndex === index
            ? "rgba(50, 50, 93, 0.3) 0px 30px 60px -12px inset, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px inset"
            : "rgba(17, 17, 26, 0.1) 0px 4px 16px, rgba(17, 17, 26, 0.05) 0px 8px 32px"
        }
        sx={{
          transition: "all 0.3s ease",
          borderLeft:
            activeIndex === index ? `4px solid ${cardColor.icon}` : "none",
          "&:hover": {
            boxShadow:
              "0 10px 20px rgba(50, 50, 93, 0.25), 0 5px 10px rgba(0, 0, 0, 0.2)",
            transform: "translateY(-5px)",
          },
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            width="50px"
            height="50px"
            borderRadius="50%"
            bgcolor={cardColor.background}
          >
            <CardIcon style={{ fontSize: "26px", color: cardColor.icon }} />
          </Box>
        </Box>

        <Box
          display="flex"
          flexDirection="column"
          alignItems="flex-start"
          mt={1}
        >
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.5px",
              fontWeight: 500,
              mb: 0.5,
              lineHeight: 1.2,
            }}
          >
            {item.label}
          </Typography>
          <Typography
            fontSize="28px"
            fontWeight="700"
            color="#1E293B"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            {isAmountCard && <CurrencyRupeeIcon fontSize="small" />}
            {formattedValue}
          </Typography>
        </Box>

        {activeIndex === index && (
          <Box
            position="absolute"
            top="10px"
            right="10px"
            width="10px"
            height="10px"
            borderRadius="50%"
            bgcolor={cardColor.icon}
            sx={{ animation: "pulse 1.5s infinite" }}
          />
        )}
      </Box>
    </Tooltip>
  );
};

const Cards = () => {
  const { selected, setSelected } = useSelectContext();
  const { itemText, setItemText } = useCardTextContext();
  const [activeIndex, setActiveIndex] = useState(null);
  const [salesData, setSalesData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (selected) {
      // Handle selection logic if needed
    } else {
      setActiveIndex(null);
    }
  }, [selected]);

  // Fetch data from new API
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/postsales/get_postsales_cards.php"
        );
        const result = await response.json();
        if (result.status && result.data) {
          const transformedData = result.data.map((item) => ({
            ...item,
            icon: iconMapping[item.key],
            label: labelMapping[item.key],
          }));
          setSalesData(transformedData);
        }
      } catch (error) {
        console.error("Error fetching sales data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCardClick = (index, key) => {
    setItemText(key);
    setSelected((prevState) => {
      if (!prevState) {
        setActiveIndex(index);
      }
      return !prevState;
    });
    if (selected) {
      setActiveIndex(index);
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="space-between"
      flexWrap="nowrap"
      overflow="auto"
      width="100%"
      sx={{
        cursor: "pointer",
        scrollbarWidth: "thin",
        "&::-webkit-scrollbar": {
          height: "6px",
        },
        "&::-webkit-scrollbar-track": {
          background: "#f1f1f1",
          borderRadius: "10px",
        },
        "&::-webkit-scrollbar-thumb": {
          background: "#888",
          borderRadius: "10px",
        },
        "&::-webkit-scrollbar-thumb:hover": {
          background: "#555",
        },
        "@media (max-width: 1200px)": {
          flexWrap: "wrap",
          justifyContent: "center",
          zIndex: 999,
          mb: "1rem",
        },
        "@keyframes pulse": {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.5 },
        },
      }}
      mb="5px"
    >
      {isLoading
        ? // Loading placeholder cards
          Array.from({ length: 5 }).map((_, index) => (
            <Box
              key={index}
              margin={1}
              width="24%"
              height="156px"
              minWidth="200px"
              borderRadius="15px"
              bgcolor="#f5f5f5"
              sx={{
                animation: "pulse 1.5s infinite ease-in-out",
                "@keyframes pulse": {
                  "0%": { opacity: 0.6 },
                  "50%": { opacity: 1 },
                  "100%": { opacity: 0.6 },
                },
              }}
            />
          ))
        : salesData.map((item, index) => (
            <SalesCard
              key={index}
              index={index}
              item={item}
              activeIndex={activeIndex}
              onClick={() => handleCardClick(index, item.key)}
            />
          ))}
    </Box>
  );
};

export default Cards;
