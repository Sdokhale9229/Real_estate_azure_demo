import {
  Box,
  Stack,
  Typography,
  Card,
  CardContent,
  Grid,
  Divider,
  // FormControl,
  // InputLabel,
  // Select,
  // MenuItem,
  Button,
} from "@mui/material";
import DashboardLayout from "../../../component/DashboardLayout";
import API from "../../../call_api/BaseURL";
import CustomDatePicker from "../../../common_component/CustomDatePicker";
import { useState } from "react";

export default function BussinessReport() {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (index) => {
    setActiveIndex(index);
  };
  const overAllTeamReport = [
    {
      text: "FTD",
    },
    {
      text: "MTD",
    },
    {
      text: "YTD ",
    },
  ];

  const insuranceAndLoan = [
    {
      insuranceText: "Health Insurance",
    },
    {
      insuranceText: "Home Loan",
    },
    {
      insuranceText: "Personal Loan",
    },

    {
      insuranceText: "LAP Loan",
    },

    {
      insuranceText: "Bussiness Loan",
    },
  ];
  return (
    <>
      <DashboardLayout>
        <Box>
          <Box
            bgcolor={"#FFFFFF"}
            boxShadow={"rgba(0, 0, 0, 0.15) 0px 2px 8px;"}
            mr={"3px"}
            padding={2}
            borderRadius={"6px"}
            border={"0.1px solid #C8C8C8"}
            mb={"3px"}
          >
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              flexDirection={["column", "row"]}
            >
              <Box>
                <Typography fontSize={"20px"} fontWeight={"600"} color={"#000"}>
                  Bussiness Report
                </Typography>
                <Typography
                  fontSize={"12px"}
                  fontWeight={"600"}
                  color={"#858585"}
                  sx={{
                    "@media (max-width: 600px)": {
                      mb: "20px",
                    },
                  }}
                >
                  Product Name
                </Typography>
              </Box>

              <Box width={"42%"}>
                <CustomDatePicker />
              </Box>
            </Stack>
          </Box>
          <Box display={"flex"} width={"100%"} gap={"10px"}>
            <Card
              style={{
                borderRadius: "8px",
                border: "1px solid #E0E0E0",
                width: "50%",
              }}
            >
              <CardContent>
                <Box display={"flex"} justifyContent={"space-between"}>
                  <Typography
                    variant="subtitle2"
                    color="textSecondary"
                    style={{ marginBottom: 16 }}
                  >
                    Total Login
                  </Typography>
                  <img
                    src={`${API.assetPath}assets/images/bussinessReportIcon1.svg`}
                    color="textSecondary"
                    style={{ marginBottom: 16 }}
                  ></img>
                </Box>
                <Divider />
                <Grid
                  container
                  justifyContent="space-between"
                  alignItems="center"
                  mt={"10px"}
                >
                  <Grid item>
                    <Typography
                      fontSize={"16px"}
                      textAlign={"center"}
                      fontWeight={"500"}
                      style={{ color: "#37CD2A" }}
                    >
                      Count
                    </Typography>
                    <Typography
                      variant="h5"
                      style={{ color: "black", fontWeight: "bold" }}
                    >
                      2,35,000
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Typography
                      fontSize={"16px"}
                      textAlign={"center"}
                      fontWeight={"500"}
                      style={{ color: "#FFD41D" }}
                    >
                      WNBP
                    </Typography>
                    <Typography
                      variant="h5"
                      style={{ color: "black", fontWeight: "bold" }}
                    >
                      2,35,000
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Typography
                      fontSize={"16px"}
                      textAlign={"center"}
                      fontWeight={"500"}
                      style={{ color: "#37CD2AB2" }}
                    >
                      Amount
                    </Typography>
                    <Typography
                      variant="h5"
                      style={{ color: "black", fontWeight: "bold" }}
                    >
                      2,35,000
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
            <Card
              style={{
                borderRadius: "8px",
                border: "1px solid #E0E0E0",
                width: "50%",
              }}
            >
              <CardContent>
                <Box display={"flex"} justifyContent={"space-between"}>
                  <Typography
                    variant="subtitle2"
                    color="textSecondary"
                    style={{ marginBottom: 16 }}
                  >
                    Total Login
                  </Typography>
                  <img
                    src={`${API.assetPath}assets/images/bussinessReportIcon1.svg`}
                    color="textSecondary"
                    style={{ marginBottom: 16 }}
                  ></img>
                </Box>
                <Divider />
                <Grid
                  container
                  justifyContent="space-between"
                  alignItems="center"
                  mt={"10px"}
                >
                  <Grid item>
                    <Typography
                      fontSize={"16px"}
                      textAlign={"center"}
                      fontWeight={"500"}
                      style={{ color: "#37CD2A" }}
                    >
                      Count
                    </Typography>
                    <Typography
                      variant="h5"
                      style={{ color: "black", fontWeight: "bold" }}
                    >
                      2,35,000
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Typography
                      fontSize={"16px"}
                      textAlign={"center"}
                      fontWeight={"500"}
                      style={{ color: "#FFD41D" }}
                    >
                      WNBP
                    </Typography>
                    <Typography
                      variant="h5"
                      style={{ color: "black", fontWeight: "bold" }}
                    >
                      2,35,000
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Typography
                      fontSize={"16px"}
                      textAlign={"center"}
                      fontWeight={"500"}
                      style={{ color: "#37CD2AB2" }}
                    >
                      Amount
                    </Typography>
                    <Typography
                      variant="h5"
                      style={{ color: "black", fontWeight: "bold" }}
                    >
                      2,35,000
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Box>

          <Box
            height={"auto"}
            borderTop={"10px solid #6E76E5"}
            bgcolor={"#fff"}
            mt={"10px"}
            borderRadius={"12px"}
            boxShadow={"md"}
          >
            <Box
              display={"flex"}
              justifyContent={"space-between"}
              padding={"5px"}
              bgcolor={"#F3F4FF"}
            >
              <Box>
                <Typography fontSize={"20px"} fontWeight={"600"}>
                  Life Insurance
                </Typography>
              </Box>
              <Box>
                <select
                  style={{
                    width: "auto",
                    marginRight: "15px",
                    height: "35px",
                    fontSize: "16px",
                    border: "1px solid #6E76E5",
                    borderRadius: "6px",
                    marginTop: "2px",
                    cursor: "pointer",
                  }}
                >
                  <option value="">Employee List</option>
                  <option value="">Employee List</option>
                  <option value="">Employee List</option>
                </select>
                {overAllTeamReport.map((dateTypes, index) => {
                  return (
                    <>
                      <Button
                        key={index}
                        sx={{
                          color: activeIndex === index ? "#fff" : "#000",
                          bgcolor:
                            activeIndex === index ? "#6E76E5" : "transparent",
                          border:
                            activeIndex === index
                              ? "0.2px solid #fff"
                              : "0.2px solid #6E76E5",
                          marginRight:
                            index !== dateTypes.length - 1 ? "15px" : "0",
                          width: "100px",
                          cursor: "pointer",
                          "&:hover": {
                            bgcolor: "#6E76E5",
                            color: "#fff",
                          },
                        }}
                        onClick={() => handleClick(index)}
                      >
                        {dateTypes.text}
                      </Button>
                    </>
                  );
                })}
              </Box>
            </Box>
            <Box
              display={"flex"}
              justifyContent={"space-around"}
              width={"100%"}
              gap={"10px"}
              mt={"20px"}
            >
              <Card
                style={{
                  borderRadius: "8px",
                  border: "2px solid #000",
                  width: "40%",
                  marginBottom: "20px",
                }}
              >
                <CardContent>
                  {/* Top Section */}
                  <Box
                    bgcolor="#6E76E5"
                    sx={{ borderRadius: "8px 8px 0 0", padding: "8px 0" }}
                  >
                    <Typography
                      variant="subtitle2"
                      color="#fff"
                      textAlign="center"
                      fontWeight="600"
                      fontSize="18px"
                      marginBottom="16px"
                    >
                      Login
                    </Typography>
                    <Box
                      display="flex"
                      justifyContent="space-around"
                      width="100%"
                    >
                      <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        bgcolor="#FF0000"
                        sx={{
                          width: "100%",
                          height: "44px",
                          borderRadius: "4px",
                        }}
                      >
                        <Typography
                          color="#fff"
                          fontWeight="600"
                          fontSize="16px"
                          textAlign="center"
                        >
                          Count
                        </Typography>
                      </Box>
                      <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        bgcolor="#FFD41D"
                        sx={{
                          width: "100%",
                          height: "44px",
                          borderRadius: "4px",
                        }}
                      >
                        <Typography
                          color="#fff"
                          fontWeight="600"
                          fontSize="16px"
                          textAlign="center"
                        >
                          WNBP
                        </Typography>
                      </Box>
                      <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        bgcolor="#FF0000"
                        sx={{
                          width: "100%",
                          height: "44px",
                          borderRadius: "4px",
                        }}
                      >
                        <Typography
                          color="#fff"
                          fontWeight="600"
                          fontSize="16px"
                          textAlign="center"
                        >
                          Amount
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Divider
                    sx={{ border: "2px solid #000", margin: "16px 0" }}
                  />

                  <Box>
                    <Box
                      display="flex"
                      justifyContent="space-around"
                      width="100%"
                    >
                      <Typography
                        color="#000"
                        fontWeight="600"
                        fontSize="18px"
                        textAlign="center"
                      >
                        55
                      </Typography>

                      <Box borderRight={"2px solid #000"} />
                      <Typography
                        color="#000"
                        fontWeight="600"
                        fontSize="18px"
                        textAlign="center"
                      >
                        30
                      </Typography>

                      <Box borderRight={"2px solid #000"} />

                      <Typography
                        color="#000"
                        fontWeight="600"
                        fontSize="18px"
                        textAlign="center"
                      >
                        5000
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>

              <Card
                style={{
                  borderRadius: "8px",
                  border: "2px solid #000",
                  width: "40%",
                  marginBottom: "20px",
                }}
              >
                <CardContent>
                  <Box
                    bgcolor="#6E76E5"
                    sx={{ borderRadius: "8px 8px 0 0", padding: "8px 0" }}
                  >
                    <Typography
                      variant="subtitle2"
                      color="#fff"
                      textAlign="center"
                      fontWeight="600"
                      fontSize="18px"
                      marginBottom="16px"
                    >
                      Issued
                    </Typography>
                    <Box
                      display="flex"
                      justifyContent="space-around"
                      width="100%"
                    >
                      <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        bgcolor="#37CD2A"
                        sx={{
                          width: "100%",
                          height: "44px",
                          borderRadius: "4px",
                        }}
                      >
                        <Typography
                          color="#fff"
                          fontWeight="600"
                          fontSize="16px"
                          textAlign="center"
                        >
                          Count
                        </Typography>
                      </Box>
                      <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        bgcolor="#FFD41D"
                        sx={{
                          width: "100%",
                          height: "44px",
                          borderRadius: "4px",
                        }}
                      >
                        <Typography
                          color="#fff"
                          fontWeight="600"
                          fontSize="16px"
                          textAlign="center"
                        >
                          WNBP
                        </Typography>
                      </Box>
                      <Box
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                        bgcolor="#37CD2A"
                        sx={{
                          width: "100%",
                          height: "44px",
                          borderRadius: "4px",
                        }}
                      >
                        <Typography
                          color="#fff"
                          fontWeight="600"
                          fontSize="16px"
                          textAlign="center"
                        >
                          Amount
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Divider
                    sx={{ border: "2px solid #000", margin: "16px 0" }}
                  />

                  <Box>
                    <Box
                      display="flex"
                      justifyContent="space-around"
                      width="100%"
                    >
                      <Typography
                        color="#000"
                        fontWeight="600"
                        fontSize="18px"
                        textAlign="center"
                        // borderRight={"1px solid #000"}
                      >
                        55
                      </Typography>

                      <Box borderRight={"2px solid #000"} />
                      <Typography
                        color="#000"
                        fontWeight="600"
                        fontSize="18px"
                        textAlign="center"
                      >
                        30
                      </Typography>
                      <Box borderRight={"2px solid #000"} />
                      <Typography
                        color="#000"
                        fontWeight="600"
                        fontSize="18px"
                        textAlign="center"
                      >
                        5000
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {insuranceAndLoan.map((loanInsurance, index) => {
            return (
              <>
                <Box
                  display={"flex"}
                  justifyContent={"space-between"}
                  padding={"5px"}
                  bgcolor={"#F3F4FF"}
                  marginTop={"10px"}
                >
                  <Box>
                    <Typography fontSize={"20px"} fontWeight={"600"}>
                      {loanInsurance.insuranceText}
                    </Typography>
                  </Box>
                </Box>
                <Box
                  display={"flex"}
                  justifyContent={"space-around"}
                  width={"100%"}
                  gap={"10px"}
                  mt={"20px"}
                  bgcolor={"#fff"}
                >
                  <Card
                    style={{
                      borderRadius: "8px",
                      border: "2px solid #000",
                      width: "40%",
                      marginBottom: "20px",
                    }}
                  >
                    <CardContent>
                      {/* Top Section */}
                      <Box
                        bgcolor="#6E76E5"
                        sx={{ borderRadius: "8px 8px 0 0", padding: "8px 0" }}
                      >
                        <Typography
                          variant="subtitle2"
                          color="#fff"
                          textAlign="center"
                          fontWeight="600"
                          fontSize="18px"
                          marginBottom="16px"
                        >
                          Login
                        </Typography>
                        <Box
                          display="flex"
                          justifyContent="space-around"
                          width="100%"
                        >
                          <Box
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            bgcolor="#FF0000"
                            sx={{
                              width: "100%",
                              height: "44px",
                              borderRadius: "4px",
                            }}
                          >
                            <Typography
                              color="#fff"
                              fontWeight="600"
                              fontSize="16px"
                              textAlign="center"
                            >
                              Count
                            </Typography>
                          </Box>
                          <Box
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            bgcolor="#FFD41D"
                            sx={{
                              width: "100%",
                              height: "44px",
                              borderRadius: "4px",
                            }}
                          >
                            <Typography
                              color="#fff"
                              fontWeight="600"
                              fontSize="16px"
                              textAlign="center"
                            >
                              WNBP
                            </Typography>
                          </Box>
                          <Box
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            bgcolor="#FF0000"
                            sx={{
                              width: "100%",
                              height: "44px",
                              borderRadius: "4px",
                            }}
                          >
                            <Typography
                              color="#fff"
                              fontWeight="600"
                              fontSize="16px"
                              textAlign="center"
                            >
                              Amount
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      <Divider
                        sx={{ border: "2px solid #000", margin: "16px 0" }}
                      />

                      <Box>
                        <Box
                          display="flex"
                          justifyContent="space-around"
                          width="100%"
                        >
                          <Typography
                            color="#000"
                            fontWeight="600"
                            fontSize="18px"
                            textAlign="center"
                          >
                            55
                          </Typography>

                          <Box borderRight={"2px solid #000"} />
                          <Typography
                            color="#000"
                            fontWeight="600"
                            fontSize="18px"
                            textAlign="center"
                          >
                            30
                          </Typography>

                          <Box borderRight={"2px solid #000"} />

                          <Typography
                            color="#000"
                            fontWeight="600"
                            fontSize="18px"
                            textAlign="center"
                          >
                            5000
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>

                  <Card
                    style={{
                      borderRadius: "8px",
                      border: "2px solid #000",
                      width: "40%",
                      marginBottom: "20px",
                    }}
                  >
                    <CardContent>
                      <Box
                        bgcolor="#6E76E5"
                        sx={{ borderRadius: "8px 8px 0 0", padding: "8px 0" }}
                      >
                        <Typography
                          variant="subtitle2"
                          color="#fff"
                          textAlign="center"
                          fontWeight="600"
                          fontSize="18px"
                          marginBottom="16px"
                        >
                          Issued
                        </Typography>
                        <Box
                          display="flex"
                          justifyContent="space-around"
                          width="100%"
                        >
                          <Box
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            bgcolor="#37CD2A"
                            sx={{
                              width: "100%",
                              height: "44px",
                              borderRadius: "4px",
                            }}
                          >
                            <Typography
                              color="#fff"
                              fontWeight="600"
                              fontSize="16px"
                              textAlign="center"
                            >
                              Count
                            </Typography>
                          </Box>
                          <Box
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            bgcolor="#FFD41D"
                            sx={{
                              width: "100%",
                              height: "44px",
                              borderRadius: "4px",
                            }}
                          >
                            <Typography
                              color="#fff"
                              fontWeight="600"
                              fontSize="16px"
                              textAlign="center"
                            >
                              WNBP
                            </Typography>
                          </Box>
                          <Box
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            bgcolor="#37CD2A"
                            sx={{
                              width: "100%",
                              height: "44px",
                              borderRadius: "4px",
                            }}
                          >
                            <Typography
                              color="#fff"
                              fontWeight="600"
                              fontSize="16px"
                              textAlign="center"
                            >
                              Amount
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      <Divider
                        sx={{ border: "2px solid #000", margin: "16px 0" }}
                      />

                      <Box>
                        <Box
                          display="flex"
                          justifyContent="space-around"
                          width="100%"
                        >
                          <Typography
                            color="#000"
                            fontWeight="600"
                            fontSize="18px"
                            textAlign="center"
                            // borderRight={"1px solid #000"}
                          >
                            55
                          </Typography>

                          <Box borderRight={"2px solid #000"} />
                          <Typography
                            color="#000"
                            fontWeight="600"
                            fontSize="18px"
                            textAlign="center"
                          >
                            30
                          </Typography>
                          <Box borderRight={"2px solid #000"} />
                          <Typography
                            color="#000"
                            fontWeight="600"
                            fontSize="18px"
                            textAlign="center"
                          >
                            5000
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Box>
              </>
            );
          })}
        </Box>
      </DashboardLayout>
    </>
  );
}
