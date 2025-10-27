import { Box, Button, FormControl, FormLabel, Input, MenuItem, Select, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { theme } from "../../common_component/Theme";
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import ImageIcon from '@mui/icons-material/Image';
import AttachFileIcon from '@mui/icons-material/AttachFile';

export default function EmailComponent() {
  const [formatType, setFormatType] = useState('format')
  const formating = (type) => {
    setFormatType(type)
  }

  const [to, setTo] = useState('')
  const [subject, setSubject] = useState('')
  const [description, setDesription] = useState('')
  const [toErrorMsg, setToErrorMsg] = useState('');
  const [subjectErrorMsg, setSubjectErrorMsg] = useState('');
  const [descriptionErrorMsg, setDescriptionErrorMsg] = useState('');
  const submitCode = () => {
    let hasError = false;
    if (to === '') {
      setToErrorMsg('To field is required');
      hasError = true;
    } else {
      setToErrorMsg('');
    }

    if (subject === '') {
      setSubjectErrorMsg('Subject field is required');
      hasError = true;
    } else {
      setSubjectErrorMsg('');
    }

    if (description === '') {
      setDescriptionErrorMsg('Description field is required');
      hasError = true;
    } else {
      setDescriptionErrorMsg('');
    }

    if (!hasError) {
      setTimeout(() => {
        setIsOpenModal(false);
        window.location.reload();
      }, 1500);
    }
  };
  return (
    <>
      <Stack direction={'column'} p={1.5}>

        <Stack direction={'row'} >
          <Typography mt={'20px'} sx={{ mr: '50px', fontSize: '16px', color: '#6b6b6b', fontWeight: '600' }}>To :</Typography>
          <FormControl variant="standard" sx={{ m: 1, minWidth: '70%' }}>

            <Select
              sx={{ width: '50%', mb: '20px', borderBottom: '1px solid #000' }}
              value={to}
              onChange={(e) => setTo(e.target.value)}
            >
              <MenuItem value="Manager">Manager</MenuItem>
              <MenuItem value="Admin">Admin</MenuItem>
            </Select>
            {toErrorMsg ? <Typography sx={{ fontSize: '12px', color: 'red', mt: -1.5 }}>{toErrorMsg}</Typography> : ''}
          </FormControl>
        </Stack>

        <Stack direction={'row'} >
          <Typography mt={'10px'} sx={{ mr: '20px', fontSize: '16px', color: '#6b6b6b', fontWeight: '600' }}>Subject :</Typography>

          <Input
            placeholder="Subject ..."
            sx={{ width: '85%', mb: '20px', borderBottom: '1px solid #000' }}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </Stack>
        {subjectErrorMsg ? <Typography sx={{ fontSize: '12px', color: 'red', marginLeft: '90px', mt: -1.5 }}>{subjectErrorMsg}</Typography> : ''}

        <Stack direction={'row'} spacing={2} justifyContent={'center'} mb={'12px'}>
          <Typography sx={{ cursor: 'pointer', color: formatType !== 'format' ? '#6b6b6b' : theme.background, fontWeight: '600' }} onClick={() => formating('format')}>Format</Typography>
          <Typography sx={{ cursor: 'pointer', color: formatType !== 'insert' ? '#6b6b6b' : theme.background, fontWeight: '600' }} onClick={() => formating('insert')}>Insert</Typography>
        </Stack>

        <Box display={'flex'} justifyContent={'center'}>
          <Box borderRadius={'8px'} width={'25%'} bgcolor={'#D3D3D3'} p={1} mb={'20px'} display={'flex'} justifyContent={'space-between'}>

            {formatType === 'format' ?
              <>
                <FormatBoldIcon sx={{ cursor: 'pointer' }} />
                <FormatItalicIcon sx={{ cursor: 'pointer' }} />
                <FormatUnderlinedIcon sx={{ cursor: 'pointer' }} />
              </>
              : formatType === 'insert' ?
                <>
                  <Stack direction={'row'} spacing={1}>

                    <ImageIcon sx={{ cursor: 'pointer' }} />
                    <Typography>Picture</Typography>
                  </Stack>
                  <Stack direction={'row'} spacing={1}>
                    <AttachFileIcon sx={{ cursor: 'pointer' }} />
                    <Typography>Files</Typography>
                  </Stack>
                </>
                : ''
            }


          </Box>
        </Box>


        <FormControl sx={{ mb: '4px' }}>
          <FormLabel sx={{ fontSize: '16px', color: '#6b6b6b', fontWeight: '600', mb: '6px' }}>Description</FormLabel>
          <textarea
            style={{ height: '100px', borderRadius: '6px', padding: 5, }}
            placeholder="Enter description..."
            value={description}
            onChange={(e) => setDesription(e.target.value)}
          />
        </FormControl>
        {descriptionErrorMsg ? <Typography sx={{ fontSize: '12px', color: 'red', }}>{descriptionErrorMsg}</Typography> : ''}


        <Box display={'flex'} justifyContent={'center'} mt={'20px'}>
          <Button sx={{ bgcolor: theme.background, color: '#fff', width: '30%' }} onClick={submitCode}>Send Email</Button>
        </Box>


      </Stack>

    </>
  );
}
