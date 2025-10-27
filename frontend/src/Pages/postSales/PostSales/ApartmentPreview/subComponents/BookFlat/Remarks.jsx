// components/Remarks.jsx
import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  Grid,
  Typography,
  TextField,
  Card,
  CardContent,
  Box,
  Checkbox,
  FormControlLabel,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  Link,
  CircularProgress,
  Alert,
} from "@mui/material";
import { styled } from "@mui/system";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import DrawIcon from "@mui/icons-material/Draw";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";

// Styled components
const RequiredAsterisk = styled("sup")({
  color: "#D32F2F",
  marginLeft: "2px",
});

const FormSection = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  marginBottom: theme.spacing(1.5),
}));

const StyledCard = styled(Card)(({ theme }) => ({
  background: "linear-gradient(135deg, #fff 0%, #fff 100%)",
  borderRadius: "15px",
  boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
  padding: theme.spacing(2),
  marginTop: 15,
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#c3cfe2",
    },
    "&:hover fieldset": {
      borderColor: "#90caf9",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#42a5f5",
      boxShadow: "0 0 0 2px rgba(66, 165, 245, 0.2)",
    },
  },
}));

const StyledFormControlLabel = styled(FormControlLabel)(({ theme }) => ({
  "& .MuiFormControlLabel-label": {
    fontSize: "0.95rem",
    color: "#424242",
  },
}));

const Remarks = ({
  remarks,
  handleInputChange,
  termsAccepted,
  setTermsAccepted,
  signatureRequired,
  setSignatureRequired,
}) => {
  const [signatureData, setSignatureData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [signatureType, setSignatureType] = useState(null);

  // Helper function to check if string is base64
  const isBase64 = (str) => {
    if (!str) return false;
    return str.startsWith('data:image') || str.startsWith('data:application/pdf');
  };

  // Helper function to determine file type from path
  const getFileType = (path) => {
    if (!path) return null;
    const extension = path.split('.').pop().toLowerCase();
    if (['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp', 'bmp'].includes(extension)) {
      return 'image';
    } else if (extension === 'pdf') {
      return 'pdf';
    }
    return null;
  };

  // Helper function to construct full URL
  const constructSignatureUrl = (documentPath) => {
    console.log("Original document path:", documentPath);
    
    // If it's base64, return as is
    if (isBase64(documentPath)) {
      console.log("Detected base64 format");
      return documentPath;
    }
    
    // If path already starts with http/https, return as is
    if (documentPath.startsWith('http://') || documentPath.startsWith('https://')) {
      console.log("Detected full URL");
      return documentPath;
    }
    
    // Remove leading slash if present
    const cleanPath = documentPath.startsWith('/') ? documentPath.substring(1) : documentPath;
    
    // Construct full URL
    const fullUrl = `https://uponlytech.com/uponly_one_realestate_uat_backend/api/company/${cleanPath}`;
    console.log("Constructed URL:", fullUrl);
    return fullUrl;
  };

  // Fetch signature when "Yes" is selected
  useEffect(() => {
    const fetchSignature = async () => {
      if (signatureRequired === "yes") {
        setLoading(true);
        setError(null);

        try {
          const response = await fetch(
            "https://uponlytech.com/uponly_one_realestate_uat_backend/api/company/company_document.php?company_id=1&document_name=Signature"
          );

          if (!response.ok) {
            throw new Error("Failed to fetch signature");
          }

          const result = await response.json();
          console.log("API Response:", result);

          if (result.status && result.data) {
            setSignatureData(result.data);
            
            // Determine signature type
            const docPath = result.data.document_path;
            console.log("Document path from API:", docPath);
            
            if (isBase64(docPath)) {
              if (docPath.startsWith('data:application/pdf')) {
                setSignatureType('base64-pdf');
              } else {
                setSignatureType('base64-image');
              }
            } else {
              const fileType = getFileType(docPath);
              setSignatureType(fileType);
            }
          } else {
            throw new Error(result.message || "Failed to fetch signature");
          }
        } catch (err) {
          setError(err.message);
          console.error("Error fetching signature:", err);
        } finally {
          setLoading(false);
        }
      } else {
        // Reset signature data when "No" is selected
        setSignatureData(null);
        setError(null);
        setSignatureType(null);
      }
    };

    fetchSignature();
  }, [signatureRequired]);

  // Render signature preview based on type
  const renderSignaturePreview = () => {
    if (!signatureData) return null;

    const signatureUrl = constructSignatureUrl(signatureData.document_path);
    console.log("Signature Type:", signatureType);
    console.log("Final Signature URL:", signatureUrl);

    // Base64 PDF
    if (signatureType === 'base64-pdf') {
      return (
        <Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#f9f9f9",
              borderRadius: "8px",
              padding: 3,
              border: "1px solid #e0e0e0",
              minHeight: "400px",
            }}
          >
            <iframe
              src={signatureUrl}
              title="Signature PDF"
              style={{
                width: "100%",
                height: "400px",
                border: "none",
                borderRadius: "4px",
              }}
            />
          </Box>
        </Box>
      );
    }

    // Base64 Image
    if (signatureType === 'base64-image') {
      return (
        <Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#f9f9f9",
              borderRadius: "8px",
              padding: 3,
              border: "1px solid #e0e0e0",
            }}
          >
            <img
              src={signatureUrl}
              alt="Signature"
              style={{
                maxWidth: "100%",
                maxHeight: "300px",
                objectFit: "contain",
              }}
              onError={(e) => {
                console.error("Failed to load base64 image");
                setError("Failed to load signature image");
              }}
            />
          </Box>
        </Box>
      );
    }

    // PDF File
    if (signatureType === 'pdf') {
      return (
        <Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#f9f9f9",
              borderRadius: "8px",
              padding: 3,
              border: "1px solid #e0e0e0",
              minHeight: "400px",
            }}
          >
            <PictureAsPdfIcon 
              sx={{ 
                fontSize: 80, 
                color: "#d32f2f", 
                mb: 2 
              }} 
            />
            <Typography variant="body1" sx={{ mb: 2, color: "#424242" }}>
              PDF Signature Document
            </Typography>
            <Link
              href={signatureUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: "#1976d2",
                fontWeight: 600,
                textDecoration: "none",
                "&:hover": {
                  textDecoration: "underline",
                },
              }}
            >
              Open PDF in New Tab
            </Link>
            <Box sx={{ width: "100%", mt: 2 }}>
              <iframe
                src={signatureUrl}
                title="Signature PDF"
                style={{
                  width: "100%",
                  height: "400px",
                  border: "none",
                  borderRadius: "4px",
                }}
              />
            </Box>
          </Box>
        </Box>
      );
    }

    // Image File (default)
    return (
      <Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#f9f9f9",
            borderRadius: "8px",
            padding: 3,
            border: "1px solid #e0e0e0",
          }}
        >
          <img
            src={signatureUrl}
            alt="Signature"
            style={{
              maxWidth: "100%",
              maxHeight: "300px",
              objectFit: "contain",
            }}
            onError={(e) => {
              console.error("Image failed to load. URL:", signatureUrl);
              setError(`Failed to load signature image. Please verify the file exists at: ${signatureUrl}`);
            }}
          />
        </Box>
      </Box>
    );
  };

  return (
    <StyledCard>
      <CardContent>
        <Grid container spacing={3}>
          {/* Remarks Section */}
          <Grid item xs={12}>
            <FormSection>
              <ChatBubbleOutlineIcon color="primary" sx={{ mr: 1 }} />
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 600,
                  color: "#1976d2",
                }}
              >
                Remarks <RequiredAsterisk>*</RequiredAsterisk>
              </Typography>
            </FormSection>
            <Typography variant="body2" sx={{ color: "#616161", mb: 1 }}>
              Please provide any additional remarks or comments.
            </Typography>
          </Grid>

          <Grid item xs={12}>
            <StyledTextField
              required
              fullWidth
              multiline
              variant="outlined"
              placeholder="Enter Remark"
              size="small"
              id="remarks"
              name="remarks"
              value={remarks}
              onChange={handleInputChange}
              rows={4}
              InputProps={{
                sx: {
                  fontSize: "1rem",
                },
              }}
            />
          </Grid>

          {/* Terms and Conditions Checkbox */}
          <Grid item xs={12}>
            <Box
              sx={{
                backgroundColor: "#f5f5f5",
                borderRadius: "8px",
                padding: 2,
                border: "1px solid #e0e0e0",
              }}
            >
              <FormSection sx={{ mb: 0 }}>
                <VerifiedUserIcon color="primary" sx={{ mr: 1 }} />
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: "#1976d2",
                  }}
                >
                  Terms & Conditions <RequiredAsterisk>*</RequiredAsterisk>
                </Typography>
              </FormSection>
              <StyledFormControlLabel
                control={
                  <Checkbox
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    sx={{
                      color: "#1976d2",
                      "&.Mui-checked": {
                        color: "#1976d2",
                      },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: "#424242" }}>
                    I accept the{" "}
                    <Link
                      href="#"
                      underline="hover"
                      sx={{ color: "#1976d2", fontWeight: 600 }}
                      onClick={(e) => e.preventDefault()}
                    >
                      Terms and Conditions
                    </Link>
                  </Typography>
                }
              />
            </Box>
          </Grid>

          {/* Signature Requirement Radio Group */}
          <Grid item xs={12}>
            <Box
              sx={{
                backgroundColor: "#f5f5f5",
                borderRadius: "8px",
                padding: 2,
                border: "1px solid #e0e0e0",
              }}
            >
              <FormSection sx={{ mb: 1 }}>
                <DrawIcon color="primary" sx={{ mr: 1 }} />
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: "#1976d2",
                  }}
                >
                  Signature Requirement <RequiredAsterisk>*</RequiredAsterisk>
                </Typography>
              </FormSection>
              <FormControl component="fieldset">
                <FormLabel
                  component="legend"
                  sx={{
                    fontSize: "0.95rem",
                    color: "#616161",
                    mb: 1,
                    "&.Mui-focused": {
                      color: "#616161",
                    },
                  }}
                >
                  Do you want signature on all documents?
                </FormLabel>
                <RadioGroup
                  row
                  value={signatureRequired}
                  onChange={(e) => setSignatureRequired(e.target.value)}
                >
                  <StyledFormControlLabel
                    value="yes"
                    control={
                      <Radio
                        sx={{
                          color: "#1976d2",
                          "&.Mui-checked": {
                            color: "#1976d2",
                          },
                        }}
                      />
                    }
                    label="Yes"
                  />
                  <StyledFormControlLabel
                    value="no"
                    control={
                      <Radio
                        sx={{
                          color: "#1976d2",
                          "&.Mui-checked": {
                            color: "#1976d2",
                          },
                        }}
                      />
                    }
                    label="No"
                  />
                </RadioGroup>
              </FormControl>
            </Box>
          </Grid>

          {/* Signature Preview Card */}
          {signatureRequired === "yes" && (
            <Grid item xs={12}>
              <Box
                sx={{
                  backgroundColor: "#ffffff",
                  borderRadius: "8px",
                  padding: 2,
                  border: "2px solid #1976d2",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 600,
                    color: "#1976d2",
                    mb: 2,
                  }}
                >
                  Signature Preview
                </Typography>

                {loading && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      minHeight: "150px",
                    }}
                  >
                    <CircularProgress />
                  </Box>
                )}

                {error && (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                  </Alert>
                )}

                {!loading && !error && signatureData && (
                  <Box>
                    {renderSignaturePreview()}
                    <Typography
                      variant="caption"
                      sx={{
                        display: "block",
                        textAlign: "center",
                        color: "#757575",
                        mt: 2,
                      }}
                    >
                      Uploaded on: {new Date(signatureData.uploaded_at).toLocaleString()}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Grid>
          )}
        </Grid>
      </CardContent>
    </StyledCard>
  );
};

Remarks.propTypes = {
  remarks: PropTypes.string.isRequired,
  handleInputChange: PropTypes.func.isRequired,
  termsAccepted: PropTypes.bool.isRequired,
  setTermsAccepted: PropTypes.func.isRequired,
  signatureRequired: PropTypes.string.isRequired,
  setSignatureRequired: PropTypes.func.isRequired,
};

export default Remarks;