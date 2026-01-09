import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Auth Context
const AuthContext = createContext();

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      localStorage.setItem('user', JSON.stringify(action.payload));
      return { ...state, user: action.payload, isAuthenticated: true };
    case 'LOGOUT':
      localStorage.removeItem('user');
      return { ...state, user: null, isAuthenticated: false };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, {
    user: JSON.parse(localStorage.getItem('user')) || null,
    isAuthenticated: !!localStorage.getItem('user'),
    loading: false,
  });

  const login = (user) => dispatch({ type: 'LOGIN', payload: user });
  const logout = () => dispatch({ type: 'LOGOUT' });
  const setLoading = (loading) => dispatch({ type: 'SET_LOADING', payload: loading });

  return (
    <AuthContext.Provider value={{ ...state, login, logout, setLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

// Theme Context
const ThemeContext = createContext();

const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      const newTheme = state.theme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      return { ...state, theme: newTheme };
    default:
      return state;
  }
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, {
    theme: localStorage.getItem('theme') || 'light',
  });

  const toggleTheme = () => dispatch({ type: 'TOGGLE_THEME' });

  useEffect(() => {
    document.body.className = state.theme;
  }, [state.theme]);

  return (
    <ThemeContext.Provider value={{ ...state, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

// Notifications Context
const NotificationsContext = createContext();

const notificationsReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications] };
    case 'MARK_READ':
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.payload ? { ...n, read: true } : n
        ),
      };
    case 'CLEAR_ALL':
      return { ...state, notifications: [] };
    default:
      return state;
  }
};

export const NotificationsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(notificationsReducer, {
    notifications: [],
  });

  const addNotification = (notification) => dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
  const markAsRead = (id) => dispatch({ type: 'MARK_READ', payload: id });
  const clearAll = () => dispatch({ type: 'CLEAR_ALL' });

  return (
    <NotificationsContext.Provider value={{ ...state, addNotification, markAsRead, clearAll }}>
      {children}
    </NotificationsContext.Provider>
  );
};

export const useNotifications = () => useContext(NotificationsContext);

// Issues Context
const IssuesContext = createContext();

const issuesReducer = (state, action) => {
  switch (action.type) {
    case 'SET_ISSUES':
      return { ...state, issues: action.payload };
    case 'ADD_ISSUE':
      return { ...state, issues: [action.payload, ...state.issues] };
    case 'UPDATE_ISSUE':
      return {
        ...state,
        issues: state.issues.map(issue =>
          issue.id === action.payload.id ? action.payload : issue
        ),
      };
    default:
      return state;
  }
};

export const IssuesProvider = ({ children }) => {
  const [state, dispatch] = useReducer(issuesReducer, {
    issues: [],
  });

  const setIssues = (issues) => dispatch({ type: 'SET_ISSUES', payload: issues });
  const addIssue = (issue) => dispatch({ type: 'ADD_ISSUE', payload: issue });
  const updateIssue = (issue) => dispatch({ type: 'UPDATE_ISSUE', payload: issue });

  return (
    <IssuesContext.Provider value={{ ...state, setIssues, addIssue, updateIssue }}>
      {children}
    </IssuesContext.Provider>
  );
};

export const useIssues = () => useContext(IssuesContext);
