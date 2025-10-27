// AddPaymentPlan.js
import React, { useState } from "react";
import { Modal, Box, Typography, TextField, Button } from "@mui/material";

const AddPaymentPlan = ({ open, handleClose, onSuccess, propertyId }) => {
  const [planName, setPlanName] = useState("");
  const [slabs, setSlabs] = useState([
    { plan_title: "", percentage: "", cost_type: "" },
  ]);
  const [error, setError] = useState(null);

  const handleAddSlab = () => {
    setSlabs([...slabs, { plan_title: "", percentage: "", cost_type: "" }]);
  };

  const handleSlabChange = (index, field, value) => {
    const updatedSlabs = [...slabs];
    updatedSlabs[index][field] = value;
    setSlabs(updatedSlabs);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Basic validation
    if (!planName.trim()) {
      setError("Plan name is required.");
      return;
    }
    for (let slab of slabs) {
      if (!slab.plan_title || !slab.percentage || !slab.cost_type) {
        setError("All slab fields are required.");
        return;
      }
    }

    // Prepare data
    const payload = {
      property_id: propertyId,
      plan_name: planName,
      slabs: slabs,
    };

    try {
      const response = await fetch(
        "https://yourdomain.com/api/addPaymentPlan.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();

      if (data.status === "success") {
        onSuccess();
        // Reset form
        setPlanName("");
        setSlabs([{ plan_title: "", percentage: "", cost_type: "" }]);
        setError(null);
      } else {
        setError(data.message || "Failed to add payment plan.");
      }
    } catch (err) {
      setError(err.message || "An error occurred.");
    }
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 600,
    bgcolor: "background.paper",
    borderRadius: "10px",
    boxShadow: 24,
    p: 4,
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="add-payment-plan-modal"
    >
      <Box sx={style}>
        <Typography
          id="add-payment-plan-modal"
          variant="h6"
          component="h2"
          gutterBottom
        >
          Add Payment Plan
        </Typography>
        {error && (
          <Typography color="error" variant="body2" gutterBottom>
            {error}
          </Typography>
        )}
        <form onSubmit={handleSubmit}>
          <TextField
            label="Plan Name"
            value={planName}
            onChange={(e) => setPlanName(e.target.value)}
            fullWidth
            margin="normal"
            required
          />
          {slabs.map((slab, index) => (
            <Box key={index} mb={2}>
              <Typography variant="subtitle1">Slab {index + 1}</Typography>
              <TextField
                label="Title"
                value={slab.plan_title}
                onChange={(e) =>
                  handleSlabChange(index, "plan_title", e.target.value)
                }
                fullWidth
                margin="normal"
                required
              />
              <TextField
                label="Percentage"
                type="number"
                value={slab.percentage}
                onChange={(e) =>
                  handleSlabChange(index, "percentage", e.target.value)
                }
                fullWidth
                margin="normal"
                required
              />
              <TextField
                label="Cost Type"
                value={slab.cost_type}
                onChange={(e) =>
                  handleSlabChange(index, "cost_type", e.target.value)
                }
                fullWidth
                margin="normal"
                required
              />
            </Box>
          ))}
          <Button onClick={handleAddSlab} variant="outlined" color="primary">
            Add Another Slab
          </Button>
          <Box mt={3} display="flex" justifyContent="flex-end">
            <Button onClick={handleClose} color="secondary" sx={{ mr: 2 }}>
              Cancel
            </Button>
            <Button type="submit" variant="contained" color="primary">
              Add Plan
            </Button>
          </Box>
        </form>
      </Box>
    </Modal>
  );
};

export default AddPaymentPlan;
