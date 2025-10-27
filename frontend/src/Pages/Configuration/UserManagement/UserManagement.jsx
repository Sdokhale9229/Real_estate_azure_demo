import React from 'react'
import {Box, Stack, Typography } from '@mui/material'
import LockOpenIcon from '@mui/icons-material/LockOpen';
import AddModeratorIcon from '@mui/icons-material/AddModerator';
import LockResetIcon from '@mui/icons-material/LockReset';
import { theme } from '../../../common_component/Theme';

export default function UserManagement() {
    return (
        <>
            <Box mb={'30px'}>
                <Typography fontSize={'16px'} fontWeight={'600'} color={'#6b6b6b'}>User Management</Typography>
                <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'}>Manage your user config's and more</Typography>
            </Box>

            <Box bgcolor={'#FFFFFF'} borderRadius={'12px'}>
                <Stack direction={'row'} spacing={2} justifyContent={'space-between'}>
                    <Box color={theme.background} >
                        <AddModeratorIcon />
                    </Box>
                    <Box width={'75%'}>
                        <Typography fontSize={'17PX'} fontWeight={'600'} color={'#6b6b6b'} mb={-0.7}>Role Configurations</Typography>
                        <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'}>User role configs</Typography>

                    </Box>

                    <Box color={theme.background} >
                        <LockResetIcon />
                    </Box>
                    <Box width={'75%'}>
                        <Typography fontSize={'20PX'} fontWeight={'600'} color={'#6b6b6b'} mb={-0.7}>Permissions</Typography>

                        <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'}>Manage user permission's on the go </Typography>

                    </Box >

                    <Box color={theme.background} >
                        <LockOpenIcon />
                    </Box>
                    <Box width={'75%'}>
                        <Typography fontSize={'20PX'} fontWeight={'600'} color={'#6b6b6b'} mb={-0.7}>Login & Sessions Configurations</Typography>

                        <Typography fontSize={'14px'} fontWeight={'500'} color={'#6b6b6b'}>Manage user logins and auto logout options </Typography>

                    </Box >


                </Stack>

            </Box>

        </>
    )
}
