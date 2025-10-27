import React from 'react';
import { Box, Avatar, Typography, Button, Stack } from '@mui/material';
//redundant
const customer = [
     
    {
      "id": 1,
      "name": "Ram Joshi",
      "email": "ramjoshi@gmail.com",
      "amount": 23263,
      "profileImage": "path/to/image1.jpg"
    },
    {
      "id": 2,
      "name": "Yogesh Patil",
      "email": "yogeshpatil@gmail.com",
      "amount": 20100,
      "profileImage": "path/to/image2.jpg"
    },
    {
      "id": 3,
      "name": "Nidhi Rai",
      "email": "nidhirai@gmail.com",
      "amount": 15000,
      "profileImage": "path/to/image3.jpg"
    }
];

const TopCustomerList = ({ customers }) => {
  return (
    <Box sx={{ backgroundColor: 'white', borderRadius: '8px', padding: '16px', width: '100%'}}>
      <Typography variant="h6" fontWeight="600">Top Customer</Typography>
      <Typography variant="body2" color="textSecondary">400+ Customers</Typography>
      <Stack spacing={2} mt={2}>
        {customers.map((customer) => (
          <Box key={customer.id} sx={{ display: 'flex', alignItems: 'center' }}>
            <Avatar src={customer.profileImage} alt={customer.name} sx={{ marginRight: '10px' }} />
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight="600">{customer.name}</Typography>
              <Typography variant="body2" color="textSecondary">{customer.email}</Typography>
            </Box>
            <Typography fontWeight="600">₹{customer.amount.toLocaleString()}</Typography>
          </Box>
        ))}
      </Stack>
      <Button variant="contained" sx={{ marginTop: '16px', width: '100%' }}>View All</Button>
    </Box>
  );
};

export default TopCustomerList;
