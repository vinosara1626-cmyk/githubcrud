import UserForm from './features/users/userForm';
import UserList from './features/users/userList';
import { Container, Typography } from '@mui/material';



export default function App() {
  return (
    <Container maxWidth="lg" sx={{ mt: { xs: 2, sm: 4 } }}>
    <Typography
      variant="h4"
      align="center"
      sx={{
        mb: 3,
        fontSize: { xs: '1.5rem', sm: '2rem' }
      }}
    >
      User Management System
    </Typography>

    <UserForm />
    <UserList />
  </Container>

  );
}
