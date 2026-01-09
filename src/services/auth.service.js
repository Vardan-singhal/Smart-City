import { apiClient } from './apiClient';

// Mock users database
const mockUsers = [
  {
    id: 1,
    email: 'citizen@example.com',
    password: 'password',
    role: 'citizen',
    name: 'John Citizen',
  },
  {
    id: 2,
    email: 'operator@example.com',
    password: 'password',
    role: 'operator',
    name: 'Jane Operator',
  },
  {
    id: 3,
    email: 'admin@example.com',
    password: 'password',
    role: 'admin',
    name: 'Admin User',
  },
  {
    id: 4,
    email: 'analyst@example.com',
    password: 'password',
    role: 'analyst',
    name: 'Data Analyst',
  },
];

// ---------------- AUTH ----------------

export const loginUser = async (email, password) => {
  await apiClient.delay(1000);

  const user = mockUsers.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Remove password before returning
  const { password: __, ...safeUser } = user;

  return {
    status: 200,
    message: 'Login successful',
    data: safeUser,
  };
};

export const signupUser = async (name, email, password, role) => {
  await apiClient.delay(1000);

  const existingUser = mockUsers.find((u) => u.email === email);
  if (existingUser) {
    throw new Error('Email already registered');
  }

  const newUser = {
    id: mockUsers.length + 1,
    name,
    email,
    password,
    role,
  };

  mockUsers.push(newUser);

  return {
    status: 201,
    message: 'Account created successfully',
    data: { id: newUser.id, name, email, role },
  };
};

// ---------------- OTP ----------------

export const requestOTP = async (email) => {
  await apiClient.delay(500);

  const userExists = mockUsers.some((u) => u.email === email);
  if (!userExists) {
    throw new Error('Email not registered');
  }

  return {
    status: 200,
    message: 'OTP sent to your email',
    otp: '123456', // mock only
    expiresIn: 300, // seconds
  };
};

export const verifyOTP = async (email, otp) => {
  await apiClient.delay(500);

  if (otp !== '123456') {
    throw new Error('Invalid OTP');
  }

  return {
    status: 200,
    message: 'OTP verified successfully',
  };
};

// ---------------- PASSWORD RESET ----------------

export const resetPassword = async (email, newPassword) => {
  await apiClient.delay(500);

  const user = mockUsers.find((u) => u.email === email);
  if (!user) {
    throw new Error('User not found');
  }

  // Mock password update
  user.password = newPassword;

  return {
    status: 200,
    message: 'Password reset successful',
  };
};
