import React from 'react';
import { Box, Avatar, Typography, Stack } from '@mui/material';
//redundant
const property =[
    {
        "name": "Y3 Palace",
        "address": "Bungalow Road Vashi",
        "price": 8067500,
        "details": {
          "beds": 4,
          "bath": 3,
          "area": "1700ft",
          "floors": 3
        },
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmVBBG2nPwGQPO3qiCbizRb7Bu8MbjdHHCdg&s",
        "owner": {
          "name": "Yogesh Patil",
          "email": "yogeshpatil@gmail.com",
          "profileImage": "path/to/owner.jpg"
        }
      }
]

const PropertyDetails = ({ property }) => {
  return (
    <Box sx={{ backgroundColor: 'white', borderRadius: '8px', padding: '16px', width: '100%' }}>
      <img src={property.image} alt={property.name} style={{ width: '100%', borderRadius: '8px' }} />
      <Typography variant="h6" fontWeight="600">{property.name}</Typography>
      <Typography variant="body2" color="textSecondary">{property.address}</Typography>
      <Typography variant="h5" fontWeight="600">₹{property.price.toLocaleString()}</Typography>

      <Stack direction="row" spacing={2} mt={2}>
        <Typography>• {property.details.beds} Beds</Typography>
        <Typography>• {property.details.bath} Bath</Typography>
        <Typography>• {property.details.area}</Typography>
        <Typography>• {property.details.floors} Floor</Typography>
      </Stack>

      <Box sx={{ display: 'flex', alignItems: 'center', marginTop: '16px' }}>
        <Avatar src={property.owner.profileImage} alt={property.owner.name} sx={{ marginRight: '10px' }} />
        <Box>
          <Typography fontWeight="600">{property.owner.name}</Typography>
          <Typography variant="body2" color="textSecondary">{property.owner.email}</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default PropertyDetails;
