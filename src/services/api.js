const API_BASE_URL = 'http://localhost:3001';

export const api = {
  // Users API
  getUsers: async (page = 1, limit = 10) => {
    try {
      console.log(`🔍 Fetching users: page=${page}, limit=${limit}`);
      
      const response = await fetch(`${API_BASE_URL}/users?_page=${page}&_limit=${limit}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      const totalCount = response.headers.get('X-Total-Count');
      const currentPage = response.headers.get('X-Page');
      const currentLimit = response.headers.get('X-Limit');
      const totalPages = response.headers.get('X-Total-Pages');
      
      console.log(`📊 API Response:`, {
        dataLength: data.length,
        totalCount,
        currentPage,
        currentLimit,
        totalPages
      });
      
      return { 
        data, 
        totalCount: parseInt(totalCount) || 0,
        currentPage: parseInt(currentPage) || page,
        currentLimit: parseInt(currentLimit) || limit,
        totalPages: parseInt(totalPages) || 0
      };
    } catch (error) {
      console.error('❌ Error fetching users:', error);
      throw error;
    }
  },

  getUserById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    } catch (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
  },

  createUser: async (userData) => {
    try {
      console.log('Creating user with data:', userData);
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      
      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`;
        
        try {
          const errorData = await response.json();
          if (errorData.error) {
            errorMessage = errorData.error;
          }
        } catch (parseError) {
          // If can't parse JSON, try to get text
          try {
            const errorText = await response.text();
            if (errorText.includes('TypeError')) {
              errorMessage = 'Server error: Invalid request data';
            } else {
              errorMessage = `Server error: ${errorText.substring(0, 100)}`;
            }
          } catch (textError) {
            errorMessage = `Server error: ${response.statusText}`;
          }
        }
        
        throw new Error(errorMessage);
      }
      
      const result = await response.json();
      console.log('User created successfully:', result);
      return result;
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  },

  updateUser: async (id, userData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      
      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`;
        
        try {
          const errorData = await response.json();
          if (errorData.error) {
            errorMessage = errorData.error;
          }
        } catch (parseError) {
          errorMessage = `Server error: ${response.statusText}`;
        }
        
        throw new Error(errorMessage);
      }
      
      return response.json();
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },

  deleteUser: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/users/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return response.ok;
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  },

  // Auth API
  login: async (credentials) => {
    // Simulate API call for demo
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (credentials.username === 'larry' && credentials.password === '123456') {
          resolve({
            id: 'larry',
            username: 'larry',
            role: 'admin'
          });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 500);
    });
  },


};
