import { TextField, InputAdornment } from '@mui/material';

const FormField = ({ icon, ...props }) => {
  return (
    <TextField
      {...props}
      fullWidth
      margin="normal"
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
          '&:hover fieldset': {
            borderColor: '#6366f1',
          },
          '&.Mui-focused fieldset': {
            borderColor: '#6366f1',
            borderWidth: 2,
          },
        },
        mb: 2.5,
        ...props.sx,
      }}
      InputProps={{
        ...props.InputProps,
        startAdornment: icon && (
          <InputAdornment position="start">
            {icon}
          </InputAdornment>
        ),
      }}
    />
  );
};

export default FormField;

