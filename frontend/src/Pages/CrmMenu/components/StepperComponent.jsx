import React, { useEffect, useMemo, useState } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  Typography,
  StepConnector,
  StepContent,
  Collapse,
} from "@mui/material";
import { green, red } from "@mui/material/colors";
import { ConvertDate } from "../../../common_component/ConvertDate";
import { get } from "../../../call_api/Services";
import API from "../../../call_api/BaseURL";

// Custom StepConnector to handle colors dynamically
const CustomStepConnector = ({ color }) => {
  return (
    <StepConnector
      sx={{
        "&.MuiStepConnector-root": {
          borderColor: color, // This applies color to the connector
        },
      }}
    />
  );
};

const StepperComponent = ({ stepperData }) => {
  const [data] =
    Array.isArray(stepperData) && stepperData.length > 0 ? stepperData : [{}];

  // console.log([stepperData]);
  // console.log(stepperData);
  // console.log([data]);

  // return
  const [openAccordion, setOpenAccordion] = useState(false);
  const [openRTSAfterLoginAccordion, setOpenRTSAfterLoginAccordion] =
    useState(false);

  const [rtsData, setRtsData] = useState([]);
  const [rtsAfterLogin, setRtsAfterLogin] = useState([]);

  const fetchRtsDetails = async () => {
    if (!data?.lead_id || !data?.clinvest_id) return;

    const params = {
      lead_id: data?.lead_id,
      clinvest_id: data?.clinvest_id,
    };
    try {
      const response = await get(API.RtsDetails, params);
      const responseRtsAfterLogin = await get(API.RtsDetailsAfterLogin, params);
      console.log(response);
      setRtsData(response);
      console.log(responseRtsAfterLogin);
      setRtsAfterLogin(responseRtsAfterLogin);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRtsDetails();
  }, []);

  console.log(data?.approval);

  const getColorForApproval = () => {
    return data?.approval === "Yes" ? green[500] : red[500];
  };

  const getColorForQC = () => {
    return data?.approval === "Yes" ? green[500] : red[500];
  };

  const getColorForRTSPostLogin = () => {
    if (data?.flc_status === "FLC Cancelled") {
      return red[500];
    } else if (data?.issunance === "Yes") {
      return green[500];
    } else {
      return red[500];
    }
  };

  const getColorForIssued = () => {
    return data?.flc_status === "FLC Cancelled"
      ? red[500]
      : data?.issunance === "Yes"
      ? green[500]
      : red[500];
  };

  const getColorForFLC = () => {
    return data?.flc_status === "FLC Over" ? green[500] : red[500];
  };

  const handleToggleRtsAccordion = () => {
    setOpenAccordion(!openAccordion);
  };

  const handleToggleRtsAfterLoginAccordion = () => {
    setOpenRTSAfterLoginAccordion(!openRTSAfterLoginAccordion);
  };

  return (
    <>
      {data != "" ? (
        <div>
          {data?.closer !== "" && data?.closer !== undefined ? (
            <Typography
              style={{
                color: green[500],
                fontSize: "15px",
                marginTop: "10px",
                fontWeight: "600",
              }}
            >
              {/* Login : {ConvertDate(data?.closer)} */}
              Login : {data?.closer}
            </Typography>
          ) : null}
          <Stepper
            activeStep={0}
            orientation="vertical"
            connector={<CustomStepConnector color={green[500]} />} // Default connector color
          >
            <Step>
              <StepLabel
                StepIconProps={{
                  style: {
                    color:
                      data?.flc_status === "FLC Cancelled"
                        ? red[500]
                        : getColorForApproval(),
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: getColorForApproval(),
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                  onClick={handleToggleRtsAccordion} // Toggle accordion on click
                >
                  RTS
                </Typography>
              </StepLabel>
              {rtsData?.map((rts) => {
                return (
                  <>
                    <Collapse in={openAccordion} timeout="auto" unmountOnExit>
                      <Typography
                        sx={{
                          fontSize: "12px",
                          color: getColorForApproval(),
                          fontWeight: "500",
                          marginTop: "8px",
                          marginBottom: "8px",
                        }}
                        key={rts?.lead_id}
                      >
                        {rts?.rts_remarks}
                      </Typography>
                    </Collapse>
                  </>
                );
              })}

              <CustomStepConnector
                color={
                  data?.flc_status === "FLC Cancelled"
                    ? red[500]
                    : getColorForApproval()
                }
              />
            </Step>

            <Step>
              <StepLabel
                StepIconProps={{
                  style: {
                    color:
                      data?.flc_status === "FLC Cancelled"
                        ? red[500]
                        : getColorForQC(),
                  },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: getColorForQC(),
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  QC
                </Typography>
              </StepLabel>
              <CustomStepConnector
                color={
                  data?.flc_status === "FLC Cancelled"
                    ? red[500]
                    : getColorForQC()
                }
              />
            </Step>

            <Step>
              <StepLabel
                StepIconProps={{
                  style: { color: getColorForRTSPostLogin() },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: getColorForRTSPostLogin(),
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                  onClick={handleToggleRtsAfterLoginAccordion} // Toggle accordion on click
                >
                  RTS Post Login
                </Typography>
              </StepLabel>
              {rtsAfterLogin?.map((rts) => {
                return (
                  <Collapse
                    in={openRTSAfterLoginAccordion}
                    timeout="auto"
                    unmountOnExit
                  >
                    <Typography
                      sx={{
                        fontSize: "12px",
                        color: getColorForRTSPostLogin(),
                        fontWeight: "500",
                        marginTop: "8px",
                        marginBottom: "8px",
                      }}
                      key={rts.lead_id}
                    >
                      {rts.rts_remarks}
                    </Typography>
                  </Collapse>
                );
              })}
              <CustomStepConnector color={getColorForRTSPostLogin()} />
            </Step>

            <Step>
              <StepLabel
                StepIconProps={{
                  style: { color: getColorForIssued() },
                }}
              >
                <Typography
                  sx={{
                    fontSize: "14px",
                    color: getColorForIssued(),
                    fontWeight: "600",
                  }}
                >
                  Issued
                </Typography>

                <Typography
                  sx={{
                    fontSize: "12px",
                    color: getColorForIssued(),
                    fontWeight: "600",
                  }}
                >
                  {/* {ConvertDate(data?.issue_date)} */}
                  {console.log(data?.issue_date)}
                  {data?.issue_date}
                </Typography>
              </StepLabel>

              <CustomStepConnector color={getColorForIssued()} />
            </Step>

            <Step>
              <StepLabel
                StepIconProps={{
                  style: { color: getColorForFLC() },
                }}
              >
                <Typography
                  sx={{
                    color: getColorForFLC(),
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  FLC
                </Typography>
                {data?.flc_date !== "" && data?.flc_date !== undefined ? (
                  <Typography
                    sx={{
                      color: getColorForFLC(),
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    Next due date :{data?.flc_date}
                  </Typography>
                ) : null}
                {data?.flc_remarks !== "" && data?.flc_remarks !== undefined ? (
                  <Typography
                    sx={{
                      color: getColorForFLC(),
                      fontSize: "12px",
                      fontWeight: "600",
                    }}
                  >
                    Remark : {data?.flc_remarks}
                  </Typography>
                ) : null}
              </StepLabel>
              {/* <CustomStepConnector color={getColorForFLC()} /> */}
            </Step>
          </Stepper>
        </div>
      ) : (
        "No Data Available"
      )}
    </>
  );
};

export default StepperComponent;
