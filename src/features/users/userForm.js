import { useDispatch, useSelector } from 'react-redux';
import { addUser, updateUser, setSelectedUser } from './userSlice';
import { userFormConfig } from '../../config/userFormConfig';
import { useState, useEffect } from 'react';

import {
  TextField,
  Button,
  Paper,
  Grid,
  Typography
} from '@mui/material';

export default function UserForm() {
  const dispatch = useDispatch();
  const selectedUser = useSelector(state => state.users.selectedUser);

  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData(selectedUser || {});
    setErrors({});
  }, [selectedUser]);

  const validate = () => {
    const newErrors = {};

    userFormConfig.forEach(field => {
      const value = formData[field.name];

      // Required validation
      if (field.required && !value) {
        newErrors[field.name] = `${field.label} is required`;
        return;
      }

      // Pattern validation
      if (field.pattern && value && !field.pattern.test(value)) {
        newErrors[field.name] = field.errorMessage;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    // Clear error on change
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const payload = {
        ...formData,
        id: selectedUser?.id, 
      };

      if (selectedUser) {
        dispatch(updateUser(payload));
      } else {
        dispatch(addUser(payload));
      }
    

    dispatch(setSelectedUser(null));
    setFormData({});
  };

  return (
    <Paper sx={{ p: 3, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        {selectedUser ? 'Edit User' : 'Add User'}
      </Typography>

      <form onSubmit={handleSubmit} noValidate>
        <Grid container spacing={2}>
          {userFormConfig.map(field => (
            <Grid item xs={12} sm={6} key={field.name}>
              <TextField
                fullWidth
                label={field.label}
                name={field.name}
                type={field.type}
                value={formData[field.name] || ''}
                onChange={handleChange}
                required={field.required}
                error={Boolean(errors[field.name])}
                helperText={errors[field.name]}
                InputLabelProps={
                  field.type === 'date'
                    ? { shrink: true }
                    : undefined
                }
              />
            </Grid>
          ))}

          <Grid item xs={12}>
            <Button
              variant="contained"
              type="submit"
            >
              {selectedUser ? 'Update User' : 'Create User'}
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
}
